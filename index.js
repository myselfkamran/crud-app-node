const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

mongoose.connect(
    process.env.DB_CONNECT,
    { useUnifiedTopology: true, useNewUrlParser: true},
    () => console.log("conected to db")
);
//import routes
const productRoutes = require("./routes/product");
//MiddleWare
app.use(express.json());
app.use(cors());

//route middle ware

app.use("/api/products", productRoutes);


app.listen(3000, () => console.log("server up and running on port 3000!"));