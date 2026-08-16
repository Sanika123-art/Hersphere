const express=require("express");
const cors=require("cors");
const protect = require("./middleware/authMiddleware");
require("dotenv").config();


const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Welcome to HerSphere API");
});

app.get("/dashboard", protect, (req, res) => {

    res.json({
        success: true,
        message: "Welcome to HerSphere Dashboard",
        user: req.user
    });

});
app.use("/api/auth", authRoutes);

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>
{
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});