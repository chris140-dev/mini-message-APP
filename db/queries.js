const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query(
    "SELECT id, username, text, added FROM messages ORDER BY added DESC, id DESC",
  );
  return rows;
}

async function getMessageById(id) {
  const { rows } = await pool.query(
    "SELECT id, username, text, added FROM messages WHERE id = $1",
    [id],
  );
  return rows[0];
}

async function insertMessage(username, text) {
  const { rows } = await pool.query(
    "INSERT INTO messages (username, text) VALUES ($1, $2) RETURNING id, username, text, added",
    [username, text],
  );
  return rows[0];
}
async function deleteMessage(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = {
  getAllMessages,
  getMessageById,
  insertMessage,
  deleteMessage,
};
module.exports = { getAllMessages, getMessageById, insertMessage };
