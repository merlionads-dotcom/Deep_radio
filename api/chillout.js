import { Readable } from 'stream';

export default async function handler(req, res) {
  const url = 'https://github.com';
  const headers = {};
  if (req.headers.range) headers.Range = req.headers.range;

  const upstream = await fetch(url, { headers });
  res.status(upstream.status);

  ['content-type', 'content-length', 'content-range', 'accept-ranges'].forEach((h) => {
    const val = upstream.headers.get(h);
    if (val) res.setHeader(h, val);
  });

  Readable.fromWeb(upstream.body).pipe(res);
}
