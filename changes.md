How your future project documentation will work
Once implemented, you'll be able to create content/projects/algoquest.mdx and write something like this.
---
slug: algoquest
draft: false
---

## Why I built AlgoQuest

I wanted to understand how competitive programming
platforms execute untrusted code and evaluate submissions.

<Callout type="info" icon="💡">
  The evaluation service runs code inside isolated
  Docker containers.
</Callout>

## System architecture

<SystemDiagram project="algoquest" />

## Submission lifecycle

1. User submits code.
2. Submission enters the BullMQ queue.
3. Evaluation worker processes the submission.
4. Docker executes the code.
5. The verdict is returned.

## Implementation details

```typescript
await submissionQueue.add("evaluate", {
  submissionId,
  language,
  code,
});
```

<Toggle title="Why did I choose BullMQ?">

BullMQ allows submission processing to run asynchronously,
independently of the API request lifecycle.

</Toggle>

## Engineering challenges

<Callout type="warning" icon="⚠️">
  Executing untrusted code requires strict isolation
  and resource limits.
</Callout>

## What I learned

Building this project helped me understand asynchronous
processing, containerization and distributed systems.
The document would automatically become accessible at:

https://trishit.netlify.app/projects/algoquest

One important distinction — this prompt gives you a Notion-style reading experience with MDX authoring in your code editor. If you want to actually write inside Notion itself and automatically publish those documents to your portfolio, that would require a Notion API integration or a separate publishing workflow. For your current setup, I'd start with MDX because it gives you version control, custom React components and complete design flexibility.