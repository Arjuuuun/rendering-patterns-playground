"use client";

import { CopyButton, HelpfulVote, Modal } from "../controls";
import { renderGuide } from "../render-guide";

// LESSON: In this route the Markdown renderer and its libraries are sent to the browser.
export function ClientGuide({ markdown }: { markdown: string }) {
  const html = renderGuide(markdown);
  return (
    <main>
      <p className="brand">SMALL BATCH COFFEE</p>
      <Modal>
        <article dangerouslySetInnerHTML={{ __html: html }} />
        <CopyButton text={markdown} />
        <HelpfulVote />
      </Modal>
    </main>
  );
}
