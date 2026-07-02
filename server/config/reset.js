import { pool } from './database.js'
import './dotenv.js'
import { fileURLToPath } from 'url'
import path, { dirname } from 'path'
import fs from 'fs'
const currentPath = fileURLToPath(import.meta.url)
const tripsFile = fs.readFileSync(path.join(dirname(currentPath), '../config/data/data.json'))
const tripsData = JSON.parse(tripsFile)

const createTripsTable = async () => {
  const createTripsTableQuery = `
      DROP TABLE IF EXISTS trips;

      CREATE TABLE IF NOT EXISTS trips (
          id serial PRIMARY KEY,
          title varchar(100) NOT NULL,
          description varchar(500) NOT NULL,
          img_url text NOT NULL,
          num_days integer NOT NULL,
          start_date date NOT NULL,
          end_date date NOT NULL,
          total_cost money NOT NULL
      );
  `
}

try {
  const res = await pool.query(createTripsTableQuery)
  console.log('🎉 trips table created successfully')
}

catch (err) {
  console.error('⚠️ error creating trips table', err)
}

const seedTripsTable = async () => {
  await createTripsTable()
}

tripsData.forEach((trip) => {

})

const insertQuery = {
    text: 'INSERT INTO trips (title, description, img_url, num_days, start_date, end_date, total_cost) VALUES ($1, $2, $3, $4, $5, $6, $7)'
}

const values = [
    trip.title,
    trip.description,
    trip.img_url,
    trip.num_days,
    trip.start_date,
    trip.end_date,
    trip.total_cost
]

pool.query(insertQuery, values, (err, res) => {
    if (err) {
        console.error('⚠️ error inserting trip', err)
        return
    }

    console.log(`✅ ${trip.title} added successfully`)
})

"start": "npm run reset && nodemon --require dotenv/config server.js",
"reset": "cd config && node --require dotenv/config reset.js"


try {
  const res = await pool.query(createDestinationsTableQuery)
  console.log('🎉 destinations table created successfully')
}
catch (err) {
  console.error('⚠️ error creating destinations table', err)
}


try {
  const res = await pool.query(createActivitiesTableQuery)
  console.log('🎉 activities table created successfully')
}

catch (err) {
  console.error('⚠️ error creating activities table', err)
}


try {
  const res = await pool.query(createTripsDestinationsTableQuery)
  console.log('🎉 trips_destinations table created successfully')
}


catch (err) {
  console.error('⚠️ error creating trips_destinations table', err)
}

try {
  const res = await pool.query(createUsersTableQuery)
  console.log('🎉 users table created successfully')
}

catch (error) {
  console.error('⚠️ error creating users table', err)
}
// import giftData from '../data/gifts.js'

// const createGiftsTable = async () => {


//     const createTableQuery = `
//     DROP TABLE IF EXISTS gifts;

//     CREATE TABLE IF NOT EXISTS gifts (
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(255) NOT NULL,
//         pricePoint VARCHAR(10) NOT NULL,
//         audience VARCHAR(255) NOT NULL,
//         image VARCHAR(255) NOT NULL,
//         description TEXT NOT NULL,
//         submittedBy VARCHAR(255) NOT NULL,
//         submittedOn TIMESTAMP NOT NULL
//     )
// `
//     try {
//     const res = await pool.query(createTableQuery)
//     console.log('🎉 gifts table created successfully')
//     }
//     catch (err) {
//     console.error('⚠️ error creating gifts table', err)
//     }
// }

// const seedGiftsTable = async () => {
//   await createGiftsTable()

//   giftData.forEach((gift) => {
//     const insertQuery = {
//     text: 'INSERT INTO gifts (name, pricePoint, audience, image, description, submittedBy, submittedOn) VALUES ($1, $2, $3, $4, $5, $6, $7)'
//   }
//     const values = [
//         gift.name,
//         gift.pricePoint,
//         gift.audience,
//         gift.image,
//         gift.description,
//         gift.submittedBy,
//         gift.submittedOn
//         ]

//     pool.query(insertQuery, values, (err, res) => {
//     if (err) {
//         console.error('⚠️ error inserting gift', err)
//         return
//     }

//     console.log(`✅ ${gift.name} added successfully`)
// })
// })

// }

// seedGiftsTable()

// export default seedGiftsTable