import { mkdir, rm, writeFile } from 'node:fs/promises';

const output = new URL('../redirect-dist/', import.meta.url);
const routes = ['', 'research/', 'tour/', 'partnership/'];
await rm(output, { recursive: true, force: true });
await Promise.all(routes.map(async (route) => {
  const url = `https://lumibion.com/${route}`;
  const folder = new URL(route, output);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>LUMIBION has moved</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="canonical" href="${url}">
  <script>location.replace(${JSON.stringify(url)} + location.search + location.hash)</script>
  <meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><p>LUMIBION has moved to <a href="${url}">lumibion.com</a>.</p></body>
</html>`);
}));
