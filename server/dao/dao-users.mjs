import db from "../db.mjs";
import User from "../models/User.mjs";

function mapRowsToUsers(rows) {
    rows.map(row => new User(
        row.id, 
        row.email, 
        row.name, 
        row.surname, 
        row.address,
        row.number
    ))
}

export default function UserDao() {

    this.getUser = (id) => {
        new Promise( (reject, resolve) => {
            const query = 'SELECT * FROM users where id=?';
            db.get(query, [id], (err, row) => {
                if (err)
                    reject(err);
                else {
                    if (row === undefined) {
                        resolve({error: 'User not found.'});
                    } else {
                        resolve(row);
                    }
                }
            });
        })
    }

    //get all users
    this.getUsers = () => {
        return new Promise( (resolve, reject) => {
            const query = 'SELECT * FROM users';
            db.all(query, (err, rows) => {
                if(err) {
                    reject(err);
                } else {
                    resolve(mapRowsToUsers(rows));
                }
            });
        });
    };

    //add user
    this.addUser = (user) => {
        return new Promise( (resolve, reject) => {
            const query = 'INSERT INTO users (email, name, surname, address, number) VALUES(?, ?, ?, ?, ?)';
            
            db.run(query, [user.email, user.name, user.surname, user.address, user.number], function (err) {
                if(err)
                    reject(err);
                else {
                    user.id = this.lastID;
                    resolve(user);
                }
            })
        })
    }

    // This function updates an existing user given its id and the new properties.
    this.updateUser = (id, user) => {
        return new Promise((resolve, reject) => {
            const query = 'UPDATE users SET email = ?, name = ?, surname = ?, address = ?, number = ?';
            
            db.run(query, [user.email, user.name, user.surname, user.address, user.number, id], function (err) {
                if (err) {
                    reject(err);
                }
                if (this.changes !== 1) {
                    resolve({error: 'User not found.'});
                } else {
                    resolve(user);
                }
            });
        });
    };

    // This function deletes an existing user given its id.
    this.deleteUser = (id) => {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM users WHERE id = ?';
            db.run(query, [id], function (err) {
                if (err) {
                    reject(err);
                } else
                    resolve(this.changes);
            });
        });
    };

}