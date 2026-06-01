//it opens the database. It has to be imported (e.g., by `dao-film.mjs`) to interact with the db.
import sqlite3 from "sqlite3";

const db = new sqlite3.Database('films.db', (err)=> {
    if (err) throw err;
})
export default db;