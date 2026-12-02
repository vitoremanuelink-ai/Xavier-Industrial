// Vercel Function: keep the Meta credential on the server.
module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Método não permitido' });
  }
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const instagramId = process.env.INSTAGRAM_ACCOUNT_ID;
  if (!token || !/^\d+$/.test(instagramId || '')) return res.status(503).json({ error: 'Integração não configurada' });
  const url = new URL('https://graph.instagram.com/v27.0/' + instagramId + '/media');
  url.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
  url.searchParams.set('limit', '5');
  try {
    const response = await fetch(url, {
      headers: { Authorization: 'Bearer ' + token },
      signal: AbortSignal.timeout(7000)
    });
    if (!response.ok) return res.status(502).json({ error: 'Publicação temporariamente indisponível' });
    const result = await response.json();
    const latest = Array.isArray(result.data) && result.data.find(item => {
      const image = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
      return image && /^https:\/\//.test(image) && /^https:\/\/www\.instagram\.com\//.test(item.permalink || '');
    });
    if (!latest) return res.status(404).json({ error: 'Nenhuma publicação disponível' });
    const image = latest.media_type === 'VIDEO' ? latest.thumbnail_url : latest.media_url;
    return res.status(200).json({
      image,
      permalink: latest.permalink,
      caption: (latest.caption || '').slice(0, 520),
      timestamp: latest.timestamp || null,
      media_type: latest.media_type
    });
  } catch (_) {
    return res.status(502).json({ error: 'Publicação temporariamente indisponível' });
  }
};
