export default async function handler(req, res) {
  const { url } = req.query;
  if (!url) {
    return res.status(400).json({ error: 'Missing URL' });
  }

  try {
    const parsed = new URL(url.includes('http') ? url : `https://${url}`);
    const response = await fetch(parsed.toString(), {
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    });

    return res.status(200).json({ expandedUrl: response.url || parsed.toString() });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to expand short URL' });
  }
}