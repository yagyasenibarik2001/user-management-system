const express =
    require("express");

const router =
    express.Router();

const auth =
    require(
        "../middleware/authMiddleware"
    );

const {
    getProfile,
    updateProfile,
    changePassword,
    getUsers,
    updateUserRole,
    deleteUser
} = require(
    "../controller/userController"
);

const role =
    require(
        "../middleware/roleMiddleware"
    );

router.get(
    "/profile",
    auth,
    getProfile
);

router.put(
    "/profile",
    auth,
    updateProfile
);

router.put(
    "/change-password",
    auth,
    changePassword
);

router.get(
  "/",
  auth,
  role("admin"),
  getUsers
);

router.put(
  "/:id/role",
  auth,
  role("admin"),
  updateUserRole
);

router.delete(
  "/:id",
  auth,
  role("admin"),
  deleteUser
);

module.exports = router;