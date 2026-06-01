//it contains all the method for interacting with the database (specifically, to interact with the `cars` table).
import Car from "./Car.mjs";
import db from "../db.mjs";

function mapRowsToCars(rows) {
    rows.map(row => new Car(
        row.id, 
        row.model, 
        row.letter, 
        row.soldDate, 
        row.arriveDate,
        row.matricula, 
        row.userId,
        row.soldTo,
        row.netValue,
        row.email,
        row.paid
    ))
    
}

export default function CarDao() {

    //get all cars
    this.getCars = () => {
        return new Promise( (resolve, reject) => {
            const query = 'SELECT * FROM cars';
            db.all(query, (err, rows) => {
                if(err) {
                    reject(err);
                } else {
                    resolve(mapRowsToCars(rows));
                }
            });
        });
    };

    //get car by id
    this.getCarById = (id) => {
        return new Promise( (resolve, reject) => {
            const query = 'SELECT * FROM cars WHERE id=?';
            db.get(query, [id] ,(err, row) => {
                if(err) {
                    reject(err);
                } else {
                    resolve(mapRowsToCars(rows));
                    if (row === undefined) {
                        resolve({error: 'Car not found.'});
                    } else {
                        console.log(row);
                        console.log([row]);

                        resolve(mapRowsToCars(row));
                    }
                }
            });
        });
    };

    //add car
    this.addCar = (car) => {
        return new Promise( (resolve, reject) => {
            const query = 'INSERT INTO cars (model, letter, arriveDate, soldDate, matricula, userId, soldTo, email, netValue, paid) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            
            let paid;
            if (car.paid===0 || car.paid === 1) {
                paid = car.paid;
            }
            else
                paid = null;

            const arriveDate = car.arriveDate ? film.arriveDate.format("YYYY-MM-DD") : null;
            const soldDate = film.soldDate ? film.soldDate.format("YYYY-MM-DD") : null;

            db.run(query, [car.title, car.favorite, rating, watchDate, car.userId], function (err) {
                if(err)
                    reject(err);
                else {
                    car.id = this.lastID;
                    resolve(car);
                }
            })
        })
    }

    // This function updates an existing car given its id and the new properties.
    this.updateCar = (id, car) => {
        return new Promise((resolve, reject) => {
            const query = 'UPDATE cars SET model = ?, letter = ?, arriveDate = ?, soldDate = ?, matricula = ?, userId = ?, soldTo = ?, email = ?, netValue = ?, paid = ? WHERE id = ?';
            let paid;
            if (car.paid===0 || car.paid === 1){
                paid = car.paid;
            }
            else
                paid = null;

            const arriveDate = car.arriveDate ? film.arriveDate.format("YYYY-MM-DD") : null;
            const soldDate = film.soldDate ? film.soldDate.format("YYYY-MM-DD") : null;

            db.run(query, [car.model, car.letter, arriveDate, soldDate, car.matricula, car.userId, car.soldTo, car.email, car.netValue, paid, id], function (err) {
                if (err) {
                    reject(err);
                }
                if (this.changes !== 1) {
                    resolve({error: 'Car not found.'});
                } else {
                    resolve(car);
                }
            });
        });
    };

    // This function deletes an existing car given its id.
    this.deleteCar = (id) => {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM cars WHERE id = ?';
            db.run(query, [id], function (err) {
                if (err) {
                    reject(err);
                } else
                    resolve(this.changes);
            });
        });
    };

}