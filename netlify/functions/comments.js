// netlify/functions/comments.js
// Netlify Function برای خواندن و نوشتن کامنت‌ها در GitHub Issues
// - GET ?path=/index.html  -> لیست کامنت‌ها برای آن path
// - POST { path, token, author, content } -> ایجاد comment (در صورت اعتبارسنجی توکن)

const OWNER = process.env.REPO_OWNER;
const REPO = process.env.REPO_NAME;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN; // ست کن در Netlify
let SECRET_TOKENS = {};
try { SECRET_TOKENS = JSON.parse(process.env.SECRET_TOKENS || '{}'); } catch(e) { SECRET_TOKENS = {}; }

const headersWithAuth = () => ({
  'Accept': 'application/vnd.github+json',
  'Authorization': `Bearer ${GITHUB_TOKEN}`,
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json'
});

const api = async (method, path, body) => {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: headersWithAuth(),
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch(e) { json = { raw: text }; }
  if (!res.ok) {
    const err = new Error('GitHub API error');
    err.status = res.status;
    err.body = json;
    throw err;
  }
  return json;
};

const findOrCreateIssue = async (path) => {
  const title = `comments: ${path}`;
  // لیست کردن issues باز (تا 100) و یافتن بر اساس title
  const issues = await api('GET', `/repos/${OWNER}/${REPO}/issues?state=open&per_page=100`);
  const found = issues.find(i => i.title === title);
  if (found) return found.number;
  const created = await api('POST', `/repos/${OWNER}/${REPO}/issues`, { title, body: `Auto-created issue to hold comments for page ${path}` });
  return created.number;
};

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' } };
  }

  try {
    if (event.httpMethod === 'GET') {
      const params = event.queryStringParameters || {};
      const path = params.path;
      if (!path) return { statusCode: 400, body: JSON.stringify({ error: 'missing path' }), headers };

      const issueNumber = await findOrCreateIssue(path);
      const comments = await api('GET', `/repos/${OWNER}/${REPO}/issues/${issueNumber}/comments?per_page=100`);
      const mapped = comments.map(c => ({ id: c.id, user: c.user ? c.user.login : null, created_at: c.created_at, body: c.body }));
      return { statusCode: 200, body: JSON.stringify({ comments: mapped }), headers };
    }

    if (event.httpMethod === 'POST') {
      const body = event.body ? JSON.parse(event.body) : {};
      const { path, token, author, content } = body;
      if (!path || !token || !content) return { statusCode: 400, body: JSON.stringify({ error: 'missing path/token/content' }), headers };

      const allowedPaths = SECRET_TOKENS[token];
      if (!allowedPaths || !Array.isArray(allowedPaths) || !allowedPaths.includes(path)) {
        return { statusCode: 403, body: JSON.stringify({ error: 'invalid token for this path' }), headers };
      }

      const issueNumber = await findOrCreateIssue(path);
      const commentBody = `Author: ${author || 'Anonymous'}\n\n${content}`;
      const created = await api('POST', `/repos/${OWNER}/${REPO}/issues/${issueNumber}/comments`, { body: commentBody });
      return { statusCode: 201, body: JSON.stringify({ ok: true, commentId: created.id }), headers };
    }

    return { statusCode: 405, body: JSON.stringify({ error: 'method not allowed' }), headers };
  } catch (err) {
    console.error(err);
    const message = err && err.body ? JSON.stringify(err.body) : (err.message || 'server error');
    return { statusCode: err.status || 500, body: JSON.stringify({ error: message }), headers };
  }
};
