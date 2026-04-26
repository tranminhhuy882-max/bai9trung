const express = require("express");
const router = express.Router();

const {
    getAll,
    getById,
    create,
    update,
    remove,
    stats,
    statsByClass
} = require("../controllers/studentController");

const { requireLogin } = require("../middleware/authMiddleware");

// protect all
router.use(requireLogin);

router.get("/", getAll);
router.get("/stats", stats);
router.get("/stats/class", statsByClass);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

module.exports = router;