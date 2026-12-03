import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Ship readable content to crawlers and visitors before JavaScript hydrates it.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  if (!template.includes('<div id="root"></div>')) throw new Error('Prerender root not found');
  await writeFile('dist/index.html', template.replace('<div id="root"></div>', () => '<div id="root">' + renderToString(createElement(App)) + '</div>'));
  console.log('Prerendered portfolio content into dist/index.html');
} finally {
  await server.close();
}
