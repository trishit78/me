import Image from "next/image";
import { isValidElement, useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { ArrowUpRight, CaretRight, Info, Lightbulb, Note, Warning, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { CopyButton } from "@/components/CopyButton";
import { SystemDiagram } from "@/components/SystemDiagram";

const calloutIcons = {
  info: Info,
  tip: Lightbulb,
  warning: Warning,
  important: WarningCircle,
  note: Note,
};

export function DocCallout({ variant = "note", title, children }: {
  variant?: keyof typeof calloutIcons;
  title?: string;
  children: ReactNode;
}) {
  const Icon = calloutIcons[variant];
  return (
    <aside className="doc-callout" data-variant={variant}>
      <Icon size={22} aria-hidden />
      <div>{title && <strong>{title}</strong>}{children}</div>
    </aside>
  );
}

export function DocToggle({ title, children }: { title: string; children: ReactNode }) {
  return <details className="doc-toggle"><summary><CaretRight size={16} />{title}</summary><div>{children}</div></details>;
}

export function DocImage({ src, alt, width, height, caption, wide }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure className={wide ? "doc-image doc-wide" : "doc-image"}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 840px) 92vw, 800px" unoptimized={!src.startsWith("/")} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function MarkdownImage({ src, alt = "", title }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;
  // Markdown images have no intrinsic dimensions in the source. Use DocImage for sized images.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} title={title} loading="lazy" className="doc-markdown-image" />;
}

export function DocVideo({ src, title, captions }: { src: string; title: string; captions?: string }) {
  if (src.startsWith("/") && !src.startsWith("//")) {
    return (
      <figure className="doc-video">
        <video controls preload="metadata" aria-label={title} src={src}>
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
        </video>
        <figcaption>{title}</figcaption>
      </figure>
    );
  }

  const url = URL.canParse(src) ? new URL(src) : undefined;
  const safeEmbed = url?.protocol === "https:" && (
    (url.hostname === "www.youtube-nocookie.com" && url.pathname.startsWith("/embed/")) ||
    (url.hostname === "player.vimeo.com" && url.pathname.startsWith("/video/"))
  );
  if (!safeEmbed) return <DocBookmark href={src} title={title} />;
  return <iframe className="doc-video-embed" src={url.href} title={title} loading="lazy" allowFullScreen />;
}

export function DocBookmark({ href, title, description }: { href: string; title: string; description?: string }) {
  const url = URL.canParse(href) ? new URL(href) : undefined;
  if (!url || !["https:", "http:"].includes(url.protocol)) return <p>{title}</p>;
  return (
    <a href={url.href} className="doc-bookmark" rel="noopener noreferrer" target="_blank">
      <span><strong>{title}</strong>{description && <span>{description}</span>}<small>{url.hostname}</small></span>
      <ArrowUpRight size={19} aria-hidden />
    </a>
  );
}

function DocCodeBlock({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  const id = useId();
  const classes = isValidElement<{ className?: string }>(children) ? children.props.className : undefined;
  const language = classes?.match(/\blanguage-([\w+-]+)/)?.[1];

  return (
    <div className="doc-code-block" id={id}>
      <div><span>{language ?? "text"}</span><CopyButton label="Copy code" codeId={id} /></div>
      <pre tabIndex={0} {...props}>{children}</pre>
    </div>
  );
}

function CopyableHeading({ as: Tag, children, id, ...props }: ComponentPropsWithoutRef<"h2"> & { as: "h1" | "h2" | "h3" }) {
  return (
    <Tag className="doc-heading" id={id} {...props}>
      {children}
      {id && <CopyButton label="Copy heading link" anchor={id} iconOnly />}
    </Tag>
  );
}

export const documentComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => <CopyableHeading as="h1" {...props} />,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <CopyableHeading as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <CopyableHeading as="h3" {...props} />,
  pre: DocCodeBlock,
  img: MarkdownImage,
  table: (props: ComponentPropsWithoutRef<"table">) => <div className="doc-table-wrap" tabIndex={0}><table {...props} /></div>,
  DocCallout,
  DocToggle,
  DocImage,
  DocVideo,
  DocBookmark,
  Highlight: ({ children }: { children: ReactNode }) => <mark>{children}</mark>,
  SystemDiagram,
};
