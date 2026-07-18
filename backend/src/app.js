const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const authRoutes =
    require("./routes/authRoutes");

const userRoutes =
    require("./routes/userRoutes");

const errorMiddleware =
    require(
        "./middleware/errorMiddleware"
    );

const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100
    })
);

app.get("/", (req, res) => {
    res.json({
        message: "API Running Successfully"
    });
});

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/users",
    userRoutes
);

app.use(
    errorMiddleware
);

module.exports = app;