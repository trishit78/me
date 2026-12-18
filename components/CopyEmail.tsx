import { CopyButton } from "./CopyButton";

export function CopyEmail({ email }: { email: string }) {
  return <CopyButton label="Copy email" text={email} />;
}
