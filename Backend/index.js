require("dotenv").config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require("cors");
const connectDB = require('./db/db.js')
const app = express();
const userRoutes = require('./routes/user.route.js');

connectDB();
app.use(express.json());
app.use(cookieParser());

const options = {
    origin: "http://localhost:5173",  
    credentials: true,       
}
app.use(cors(options));





app.use('/api/users', userRoutes);
/* 
app.all("*", (req, res, next) =>{
    next(new AppError(`can't find the${decodeURIComponent(req.originalUrl)} on the server!`, 404));
})

app.use(errorHandler);

 */
const port = process.env.PORT || 5500;
app.listen(port, () =>{
    console.log("Server is listening on port: ", port);
});