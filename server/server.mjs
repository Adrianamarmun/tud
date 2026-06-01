//the main file of the server. It defines all the API endpoints and behavior. 
// It interacts with the database and returns to the client the desired data.
import express from 'express';
import morgan from 'morgan'; // logging middleware
import {check, validationResult} from 'express-validator'; // validation middleware

import Film from "./Film.mjs";

import FilmDao from "./dao-films.mjs";
import UserDao from "./dao-users.mjs";


const filmDao = new FilmDao();
const userDao = new UserDao();

/*** init express and set up the middlewares ***/
const app = express();
app.use(morgan('dev'));
app.use(express.json());

// Only keep the error message in the response
const errorFormatter = ({msg}) => {
    return msg;
};

async function validateUserId(req, res, next) {
    const {userId} = req.body;

    try {
        const result = await userDao.getUser(userId);
        if (result.error) {
            res.status(404).json(result).end();
        } else {
            next();
        }
    } catch (err) {
        res.status(503).json({error: err.message}).end();
    }
}

const filmValidation = [
    check('title').isString().notEmpty(),
    check('favorite').isBoolean().optional(),
    check('watchDate').optional({nullable: true}).isISO8601({strict: true}).toDate(),  // valid ISO date, without time
    check('rating').optional({nullable: true}).isInt({min: 1, max: 5}),
    validateUserId
];

/*** Films APIs ***/
// 1. Retrieve the list of all the available films.
// GET /api/films
app.get('/api/films', (req, res) => {
    filmDao.getFilms()
    .then(films => res.json(films))
    .catch((err) => res.status(500).json(err));
})


// 2. Retrieve a film, given its "id".
// GET /api/films/<id>
app.get('/api/films/:id', async (req, res) => {
    try 
    {
        const result = await filmDao.getFilmsById(req.params.id)
        if (result.error) {
            res.status(404).json(result);
        } else {
            res.json(result);
        }

    } catch (err) {
        res.status(500).end();
    }
})

// 3. Create a new film, by providing all relevant information.
// POST /api/films
app.post('/api/films', filmValidation, async (req, res) => {
    const invalidFields = validationResult(req);
    if (!invalidFields.isEmpty()) {
        return onValidationErrors(invalidFields, res);
    }

    const favorite = req.body.favorite ? req.body.favorite : false;
    const watchDate = req.body.watchDate ? req.body.watchDate : null;
    const rating = req.body.rating ? req.body.rating : null;
    const film = new Film('', req.body.title, favorite, watchDate, rating, req.body.userId);

    try
    {
        const result = await filmDAO.addFilm(film);
        res.json(result);
    } catch (err) {
        res.status(503).json({error: `Database error during the creation of new film: ${err}`});
    }
})

//Activating the server
const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}/`)); 
