const express = require("express");
const dotenv = require("dotenv");

//pc issue 
const dns = require("dns");

dns.setServers(['8.8.8.8', '8.8.4.4']);
// issue 

dotenv.config();
const connectDB = require("./config/db");

connectDB();
const app = express();


app.use(express.json());
const helloRoutes = require("./routes/helloRoutes");
const userRoutes = require("./routes/userRoutes");
const loginRoutes = require("./routes/loginRoutes");
const profileRoutes = require("./routes/profileRoutes");
app.use("/api", helloRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", loginRoutes);
app.use("/api/profile", profileRoutes);
const PORT =  5000;

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});