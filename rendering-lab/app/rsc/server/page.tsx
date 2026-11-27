import { guide } from "../guide-data";
import { renderGuide } from "../render-guide";
import { CopyButton, HelpfulVote, Modal } from "../controls";

// LESSON: This Server Component renders Markdown without sending its libraries to the browser.
function Article() {
  const html = renderGuide(guide);
  return <article dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function ServerPage() {
  // LESSON: The server-rendered article is passed into the client modal as children.
  return (
    <main>
      <p className="brand">SMALL BATCH COFFEE</p>
      <Modal>
        <Article />
        <CopyButton text={guide} />
        <HelpfulVote />
      </Modal>
    </main>
  );
}
