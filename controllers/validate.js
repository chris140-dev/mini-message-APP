const MAX_USERNAME = 50;
const MAX_TEXT = 500;
const MAX_INT = 2147483647;

function validateMessage(body) {
  const data = body ?? {};
  const username = String(data.username ?? "").trim();
  const text = String(data.text ?? "").trim();
  const errors = [];

  if (!username) errors.push("Name is required.");
  else if (username.length > MAX_USERNAME)
    errors.push(`Name must be at most ${MAX_USERNAME} characters.`);

  if (!text) errors.push("Message is required.");
  else if (text.length > MAX_TEXT)
    errors.push(`Message must be at most ${MAX_TEXT} characters.`);

  return { values: { username, text }, errors };
}

function parseId(value) {
  if (!/^\d+$/.test(String(value))) return null;
  const id = Number(value);
  return id >= 1 && id <= MAX_INT ? id : null;
}

module.exports = { validateMessage, parseId, MAX_USERNAME, MAX_TEXT };
