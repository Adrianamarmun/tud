import db from "../db.mjs";
import Customer from "../models/Customer.mjs";

function mapRowsToCustomer(rows) {
    rows.map(row => new Customer(
        row.id, 
        row.email, 
        row.name, 
        row.surname, 
        row.address,
        row.number
    ))
}

export default function CustomerDao() {

    //get all customer
    this.getCustomers = () => {
        return new Promise( (resolve, reject) => {
            const query = 'SELECT * FROM customers';
            db.all(query, (err, rows) => {
                if(err) {
                    reject(err);
                } else {
                    resolve(mapRowsToCustomer(rows));
                }
            });
        });
    };

    this.getCustomer = (id) => {
        new Promise( (reject, resolve) => {
            const query = 'SELECT * FROM customers where id=?';
            db.get(query, [id], (err, row) => {
                if (err)
                    reject(err);
                else {
                    if (row === undefined) {
                        resolve({error: 'Customer not found.'});
                    } else {
                        resolve(mapRowsToCustomer(row));
                    }
                }
            });
        })
    }

    //add customer
    this.addCustomer = (cust) => {
        return new Promise( (resolve, reject) => {
            const query = 'INSERT INTO customers (email, name, surname, address, number) VALUES(?, ?, ?, ?, ?)';
            
            db.run(query, [cust.email, cust.name, cust.surname, cust.address, cust.number], function (err) {
                if(err)
                    reject(err);
                else {
                    cust.id = this.lastID;
                    resolve(cust);
                }
            })
        })
    }

    // This function updates an existing customer given its id and the new properties.
    this.updateCustomer = (id, cust) => {
        return new Promise((resolve, reject) => {
            const query = 'UPDATE customers SET email = ?, name = ?, surname = ?, address = ?, number = ?';
            
            db.run(query, [cust.email, cust.name, cust.surname, cust.address, cust.number, id], function (err) {
                if (err) {
                    reject(err);
                }
                if (this.changes !== 1) {
                    resolve({error: 'Customer not found.'});
                } else {
                    resolve(cust);
                }
            });
        });
    };

    // This function deletes an existing customer given its id.
    this.deleteCustomer = (id) => {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM customers WHERE id = ?';
            db.run(query, [id], function (err) {
                if (err) {
                    reject(err);
                } else
                    resolve(this.changes);
            });
        });
    };

}