const express = require("express");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

// session
app.use(session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true
}));

// middleware
app.use(logger);

// routes
app.use("/", authRoutes);
app.use("/students", studentRoutes);

// error handler
app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
// sync (block)
app.get("/heavy-sync", (req, res) => {
    console.log("Start sync");

    const start = Date.now();
    while (Date.now() - start < 5000) {}

    console.log("End sync");

    res.json({ message: "Done sync" });
});

// async (non-block)
app.get("/heavy-async", (req, res) => {
    console.log("Start async");

    setTimeout(() => {
        console.log("End async");
        res.json({ message: "Done async" });
    }, 5000);
});