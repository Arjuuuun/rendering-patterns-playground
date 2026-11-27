import type { ReactNode } from "react";
import "./style.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  // LESSON: This plain script listens before React attaches its handlers.
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          window.hydrationStartedAt = performance.now();
          window.pageHydrated = false;
          window.beforeHydrationClicks = 0;
          document.addEventListener('click', function (event) {
            if (!window.pageHydrated && event.target instanceof Element && event.target.closest('#add-to-cart')) {
              window.beforeHydrationClicks += 1;
              var message = document.getElementById('early-clicks');
              if (message) message.textContent = 'You tapped ' + window.beforeHydrationClicks + ' times before the page was ready';
            }
          });
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
