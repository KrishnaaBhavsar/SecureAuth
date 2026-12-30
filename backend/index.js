require("dotenv").config();
const express = require("express")
const app = express();

const PORT=process.env.port||3000;

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const cookieParser = require("cookie-parser");
const cors = require("cors");
const checkOrigin = require("./middleware/csrfMiddleware");

const userRoutes = require("./routes/userRoutes");

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

//Middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(checkOrigin);


//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users",userRoutes);


app.get("/",(req,res)=>{
    res.send("SecureAuth Backend root directory ");
})

// Database connection and server startup
connectDB()
    .then(()=>{
        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}`);
        });
    })
    .catch(err=>{
        console.log(err.message);
        process.exit(1);
    })





