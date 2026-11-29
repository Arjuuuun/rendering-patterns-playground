// LESSON: This server-rendered time is saved with each rendered page.
export default function Footer() {
  const time = new Date().toLocaleTimeString("en-GB", { hour12: false });
  return <footer>Rendered at {time}</footer>;
}
