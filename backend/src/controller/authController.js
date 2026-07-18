const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("../config/db");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const [existing] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    await db.query(
      `
      INSERT INTO users
      (name,email,password)
      VALUES (?,?,?)
      `,
      [
        name,
        email,
        hashedPassword
      ]
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = rows[0];

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    const accessToken =
      generateAccessToken(user);

    const refreshToken =
      generateRefreshToken(user);

    await db.query(
      `
      UPDATE users
      SET refreshToken=?
      WHERE id=?
      `,
      [
        refreshToken,
        user.id
      ]
    );

    res.json({
      success: true,
      accessToken,
      refreshToken,
      role: user.role,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


exports.refreshToken = async (
  req,
  res
) => {
  try {
    const { refreshToken } =
      req.body;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token required"
      });
    }

    const [rows] =
      await db.query(
        `
        SELECT *
        FROM users
        WHERE refreshToken=?
        `,
        [refreshToken]
      );

    if (!rows.length) {
      return res.status(403).json({
        message: "Invalid refresh token"
      });
    }

    jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET,
      (err, decoded) => {
        if (err) {
          return res
            .status(403)
            .json({
              message:
                "Refresh token expired"
            });
        }

        const accessToken =
          jwt.sign(
            {
              id: decoded.id,
              role: rows[0].role
            },
            process.env
              .JWT_ACCESS_SECRET,
            {
              expiresIn: "15m"
            }
          );

        res.json({
          accessToken
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.logout = async (
  req,
  res
) => {

  await db.query(
    `
    UPDATE users
    SET refreshToken=NULL
    WHERE id=?
    `,
    [req.user.id]
  );

  res.json({
    success:true,
    message:"Logged out"
  });
};

const {
  generateAccessToken,
  generateRefreshToken
} = require("../utils/generateTokens");