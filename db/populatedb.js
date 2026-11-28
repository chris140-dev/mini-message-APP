const pool = require("./pool");

const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS messages (
    id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username  VARCHAR(50)  NOT NULL,
    text      VARCHAR(500) NOT NULL,
    added     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
  );
`;

async function main() {
  console.log("Setting up database...");
  await pool.query(CREATE_TABLE);

  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM messages",
  );
  if (rows[0].count === 0) {
    await pool.query(
      `INSERT INTO messages (username, text) VALUES
         ('Amando',  'Hi there!'),
         ('Charles', 'Hello World!')`,
    );
    console.log("Inserted 2 sample messages.");
  } else {
    console.log(
      `Table already has ${rows[0].count} message(s), skipping sample data.`,
    );
  }
  console.log("Done.");
}

main()
  .catch((err) => {
    console.error("Database setup failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
