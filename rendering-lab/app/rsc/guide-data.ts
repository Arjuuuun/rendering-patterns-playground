import "server-only";

// LESSON: This data module can only be imported by server code.
export const guide = `# Brewing guide

Make a bright cup of Guji Natural with a simple pour-over.

## Recipe

- Use 15 g of coffee and 250 g of water.
- Grind the coffee medium-fine.
- Pour a little water to bloom, then slowly add the rest.

## A simple timer

\`\`\`javascript
const brewSeconds = 180;
console.log(\`Brew for \${brewSeconds} seconds\`);
\`\`\`
`;
