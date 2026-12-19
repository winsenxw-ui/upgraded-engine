// Proxy aman ke football-data.org. Token disimpan di environment variable Netlify,
// bukan di kode halaman.
const ALLOWED = [
// Proxy aman ke football-data.org. Token disimpan di environment variable Netlify,
// bukan di kode halaman.
const ALLOWED = [
  /^competitions\/(PL|PD|SA|BL1|FL1)\/(teams|standings|matches)$/,
  /^teams\/\d+\/matches$/
];
const PARAMS = ['status', 'season', 'limit', 'dateFrom', 'dateTo'];

exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const path = q.path || '';

  if (!ALLOWED.some((re) => re.test(path))) {
    return json(400, { message: 'Path tidak diizinkan.' });
  }
  const token = process.env.FOOTBALL_DATA_TOKEN;
  if (!token) {
    return json(500, { message: 'FOOTBALL_DATA_TOKEN belum diatur di Netlify.' });
  }

  const url = new URL('https://api.football-data.org/v4/' + path);
  PARAMS.forEach((k) => {
    if (/^[\w,-]+$/.test(q[k] || '')) url.searchParams.set(k, q[k]);
  });

  try {
    const res = await fetch(url, { headers: { 'X-Auth-Token': token } });
    const body = await res.text();
    return {
      statusCode: res.status,
      headers: {
        'Content-Type': 'application/json',
        ...(res.ok ? { 'Cache-Control': 'public, max-age=300' } : {})
      },
      body
    };
  } catch (err) {
    return json(502, { message: 'Gagal menghubungi football-data.org.' });
  }
};

function json(statusCode, obj) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obj)
  };
}  /^competitions\/(PL|PD|SA|BL1|FL1)\/(teams|standings)$/,
  /^teams\/\d+\/matches$/
];
const PARAMS = ['status', 'season', 'limit'];

exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const path = q.path || '';

  if (!ALLOWED.some((re) => re.test(path))) {
    return json(400, { message: 'Path tidak diizinkan.' });
  }
  const token = process.env.FOOTBALL_DATA_TOKEN;
  if (!token) {
    return json(500, { message: 'FOOTBALL_DATA_TOKEN belum diatur di Netlify.' });
  }

  const url = new URL('https://api.football-data.org/v4/' + path);
  PARAMS.forEach((k) => {
    if (/^[\w,-]+$/.test(q[k] || '')) url.searchParams.set(k, q[k]);
  });

  try {
    const res = await fetch(url, { headers: { 'X-Auth-Token': token } });
    const body = await res.text();
    return {
      statusCode: res.status,
      headers: {
        'Content-Type': 'application/json',
        ...(res.ok ? { 'Cache-Control': 'public, max-age=300' } : {})
      },
      body
    };
  } catch (err) {
    return json(502, { message: 'Gagal menghubungi football-data.org.' });
  }
};

function json(statusCode, obj) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obj)
  };
}
