
const express = require("express");
const router = express.Router();

const penulisController = require("../controller/penulisController.js");
const komikController = require("../controller/komikController.js");
const genreController = require("../controller/genreController.js");

const authMiddleware = require("../middleware/authMiddleware.js");
const uploadMiddleware = require("../middleware/uploadMiddleware.js");

// REGISTER DAN LOGIN
router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

// CRUD GENRE
router.get("/genre", authMiddleware, genreController.getAll);
router.post("/genre", authMiddleware, genreController.create);
router.put("/genre/:id", authMiddleware, genreController.update);
router.delete("/genre/:id", authMiddleware, genreController.remove);

// CRUD KOMIK
router.get("/komik", authMiddleware, komikController.getAll);

router.post(
    "/komik",
    authMiddleware,
    uploadMiddleware.single("gambar"),
    komikController.create
);

router.put("/komik/:id", authMiddleware, komikController.update);
router.delete("/komik/:id", authMiddleware, komikController.remove);

module.exports = router;
