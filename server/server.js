const express = require("express"); // Node.js library, helps you create web servers and handle routes
const morgan = require("morgan"); // 3rd party middleware, Useful for debugging and monitoring 
require("dotenv").config(); // keeps secrets/configs out of your code.
const db = require('./db/index')
const cors = require("cors"); // 3rd party middleware, allows your server to handle requests from different origins (like your React frontend).

const app = express(); // Creates the Express app, this is your server

app.use(cors()); //Enables CORS for all routes, allowing your server to handle requests from different origins (like your React frontend).

// app.use(morgan("dev"));

//Middleware - write at the top (can be multiple)
// app.use((req,res, next) => { //global middleware — it runs before every request
//   console.log("Middleware ran!!");
//   next(); //tells Express to move to the next middleware or route handler
// })

// app.use((req,res, next) => { 
//   console.log("Second Middleware ran!!");
//   next(); 
// })



app.use(express.json()); //middleware - takes data from POST request body from postman and attach to req.body.
//This tells Express to parse JSON bodies in requests (like from Postman).
//Example: if a POST request sends { "name": "Pizza Hut" }, it becomes available as req.body in your route.







//Get all restaurants
app.get("/getRestaurants", async(req, res) => {
  try {

    const results = await db.query("SELECT * FROM restaurants;");

    // console.log(results.rows);
  
    //ye hum server pe dikhayenge aur postman (main) pe bhi
    res.status(200).json({
      status: "Success",
      results: results.rows.length,
      data: {
        restaurants: results.rows,
      }
    })

  } catch (error) {
    console.error(error.message);
  }
});



//Indiv restaurants.
app.get("/getRestaurants/:id", async(req,res) => {
  try {

    const results = await db.query("SELECT * FROM restaurants WHERE id = $1", [req.params.id])
    console.log(results.rows[0]);

    const reviews = await db.query("SELECT * FROM reviews WHERE restaurant_id = $1", [req.params.id]);
    console.log(reviews.rows);

    console.log("Requested restaurant id:", req.params.id); // Access the "id" from URL
    console.log(`Fetching reviews for restaurant id: ${req.params.id}`);


    //ye hum server pe dikhayenge aur postman pe bhi
    res.status(200).json({
      status: "Success",
      message: `You requested restaurant with id ${req.params.id}`, //:id is a route parameter — Express captures it and stores it in req.params.id
      reviews_Length: reviews.rows.length,
      data: {
        restaurant: results.rows[0],
        reviews: reviews.rows
      }
    });

  } catch (error) {
    console.error(error.message);
  }
})



//Create restaurant
app.post('/getRestaurants', async(req, res) => {
  try {

    const results = await db.query("INSERT INTO restaurants ( name, location, price_range) values ($1, $2 , $3) returning *;", [req.body.name, req.body.location, req.body.price_range]);

    console.log(results.rows);

    //ye postman pe dikhega.
    res.status(201).json({
      status: "Created!",
      restaurant: results.rows[0],
    })

  } catch (error) {
    console.error(error.message);
  }
})



//Update 
app.put('/getRestaurants/:id', async(req,res) => {
  try {

    const results = await db.query("UPDATE restaurants SET name = $1, location = $2, price_range = $3 where id = $4 returning *", [req.body.name, req.body.location, req.body.price_range, req.params.id]);

    console.log(results.rows[0]);

    //ye postman pe dikhega.
    res.status(200).json({
      status: "Success",
      body: results.rows[0]
    })

  } catch (error) {
    console.error(error.message);
  }
})



//Delete
app.delete('/getRestaurants/:id', async(req,res) => {
  try {
    
    const results = await db.query("DELETE FROM restaurants where id = $1;", [req.params.id])

    //ye postman pe dikhega.
    res.status(204).json({
      status: "Successfully Deleted!"
    })

  } catch (error) {
    console.error(error.message);
  }
})







const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is On!! Listening on Port ${port}`);
});
