const bcrypt =
    require("bcryptjs");

const db =
    require("../config/db");

exports.getProfile =
    async (req, res) => {
        try {
            const [rows] =
                await db.query(
                    `
        SELECT
        id,
        name,
        email,
        role,
        created_at
        FROM users
        WHERE id=?
      `,
                    [req.user.id]
                );

            if (!rows.length) {
                return res
                    .status(404)
                    .json({
                        message:
                            "User not found"
                    });
            }

            res.json(rows[0]);
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    };


exports.updateProfile =
    async (req, res) => {
        try {
            const {
                name,
                email
            } = req.body;

            await db.query(
                `
      UPDATE users
      SET name=?, email=?
      WHERE id=?
    `,
                [
                    name,
                    email,
                    req.user.id
                ]
            );

            res.json({
                success: true,
                message:
                    "Profile updated"
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    };


exports.changePassword =
    async (req, res) => {
        try {
            const {
                currentPassword,
                newPassword
            } = req.body;

            const [rows] =
                await db.query(
                    `
        SELECT *
        FROM users
        WHERE id=?
      `,
                    [req.user.id]
                );

            const user =
                rows[0];

            const match =
                await bcrypt.compare(
                    currentPassword,
                    user.password
                );

            if (!match) {
                return res
                    .status(400)
                    .json({
                        message:
                            "Current password incorrect"
                    });
            }

            const hashedPassword =
                await bcrypt.hash(
                    newPassword,
                    10
                );

            await db.query(
                `
      UPDATE users
      SET password=?
      WHERE id=?
    `,
                [
                    hashedPassword,
                    req.user.id
                ]
            );

            res.json({
                success: true,
                message:
                    "Password changed successfully"
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    };


exports.getUsers = async (req, res) => {
    try {
        const page =
            parseInt(req.query.page) || 1;

        const limit =
            parseInt(req.query.limit) || 10;

        const offset =
            (page - 1) * limit;

        const search =
            req.query.search || "";

        const [users] =
            await db.query(
                `
        SELECT
        id,
        name,
        email,
        role,
        created_at
        FROM users
        WHERE
        name LIKE ?
        OR email LIKE ?
        LIMIT ?
        OFFSET ?
        `,
                [
                    `%${search}%`,
                    `%${search}%`,
                    limit,
                    offset
                ]
            );

        const [count] =
            await db.query(
                `
        SELECT COUNT(*) AS total
        FROM users
        WHERE
        name LIKE ?
        OR email LIKE ?
        `,
                [
                    `%${search}%`,
                    `%${search}%`
                ]
            );

        res.json({
            total:
                count[0].total,
            page,
            limit,
            users
        });
    } catch (error) {
        res.status(500).json({
            message:
                error.message
        });
    }
};


exports.updateUserRole =
    async (req, res) => {
        try {
            const { role } =
                req.body;

            if (
                role !== "admin" &&
                role !== "user"
            ) {
                return res
                    .status(400)
                    .json({
                        message:
                            "Invalid role"
                    });
            }

            await db.query(
                `
        UPDATE users
        SET role=?
        WHERE id=?
        `,
                [
                    role,
                    req.params.id
                ]
            );

            res.json({
                success: true,
                message:
                    "Role updated"
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    };


exports.deleteUser =
    async (req, res) => {
        try {
            await db.query(
                `
        DELETE FROM users
        WHERE id=?
        `,
                [req.params.id]
            );

            res.json({
                success: true,
                message:
                    "User deleted"
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    };