# Writing project documentation

## Add a project

Add an entry to `featured` or `workshop` in [data/content.ts](data/content.ts). Give it a unique lowercase slug with hyphens between words. The app uses that slug for its URL and for architecture embeds. Keep it stable after sharing the document.

Put artwork under `public/` and set the project’s `cover` with its `src`, a pastel `tone`, and a `motif` from the existing types. The cover can be an illustration made for the project. Use separate screenshots in the document when they explain a workflow.

## Create and preview a draft

1. Copy [content/templates/project-template.mdx](content/templates/project-template.mdx) to `content/projects/<slug>.mdx`. The filename must match the project record.
2. Keep `status: draft` in the YAML front matter and replace the example blocks with details you have verified.
3. Run `npm run dev` and open `http://localhost:3000/projects/<slug>` or use the project's **Read notes** link. The homepage links to drafts in local development. Production links, previous/next navigation, and the sitemap list published documents.

[The AlgoQuest draft](content/projects/algoquest.mdx) includes an editable Excalidraw diagram, an interactive submission flow, a screenshot, and local setup instructions.

## Use document blocks

Regular Markdown supports headings, emphasis, strikethrough, links, blockquotes, lists, checklists, dividers, and tables. The table of contents appears automatically when there are at least three headings from levels one to three. Duplicate headings receive different anchor IDs. Keep heading text stable if you have shared its anchor.

Pass the actual image dimensions and meaningful alternative text for screenshots. Use `wide` for figures or diagrams that need more room on desktop.

```mdx
<DocImage src="/algoquest.png" alt="AlgoQuest problem editor" width={1909} height={979} caption="The problem prompt and code editor." wide />

<DocCallout variant="tip" title="Worker responsibility">

The evaluator is responsible for running submissions.

</DocCallout>

<SystemDiagram project="algoquest" wide />

<DocToggle title="More details">

Nested Markdown works here. Keep a blank line before and after it.

</DocToggle>

<Highlight>Highlight a short phrase.</Highlight>

<DocBookmark href="https://github.com/trishit78/algoquest" title="AlgoQuest source" />

<DocVideo src="/walkthrough.mp4" title="Walkthrough" captions="/walkthrough.en.vtt" />
```

Callout variants are `info`, `tip`, `warning`, `important`, and `note`. Video can also use a privacy-enhanced YouTube embed or a Vimeo player URL. For an internal link, use Markdown with a published route such as `/projects/algoquest`.

Code fences support syntax highlighting and copying. Add a language after the opening fence.

````mdx
```ts
const project = "algoquest";
```
````

Project documents run as trusted source during rendering. Keep MDX in this repository and use the provided blocks.

## Publish or update a document

Change the front matter to `status: published` when the document is ready. If you track revisions, add `updated: "YYYY-MM-DD"` with the actual date of the change. The page and sitemap use that date. The reading time is calculated from the document.

Run `npm run lint` and `npm run build`, then preview with `npm run start`. Check the direct URL and the new link in the project gallery. On the deployed site, set `NEXT_PUBLIC_SITE_URL` to the public origin so canonical URLs and sitemap entries point to the right place. Upload the build through your normal deployment workflow when ready.

To edit a published document, change its MDX and update its date. To withdraw it, set its status back to `draft` and rebuild. The route and public links then disappear from production.
