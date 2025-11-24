const router = require("express").Router();
const validate = require("../middlewares/validate.middleware");
const verifyToken = require("../middlewares/auth.middleware"); // <-- Import ini
const requireRole = require("../middlewares/role.middleware"); // <-- Import ini

const {
  createArticleSchema,
  updateArticleSchema,
  listArticlesSchema,
} = require("../utils/articles.validation");

const {
  listArticles,
  createArticle,
  updateArticle,
  deleteArticle,
} = require("../controllers/articles.controller");

// Public: Siapa saja boleh baca
router.get("/", validate(listArticlesSchema), listArticles);

// Protected: Harus Login (User/Admin)
router.post(
  "/",
  verifyToken,
  requireRole("user", "admin"),
  validate(createArticleSchema),
  createArticle
);

// Protected: Harus Login (Cek kepemilikan ada di service)
router.put(
  "/:id",
  verifyToken,
  validate(updateArticleSchema),
  updateArticle
);

// Admin Only: Hanya admin yang boleh hapus
router.delete(
  "/:id",
  verifyToken,
  requireRole("admin"),
  deleteArticle
);

module.exports = router;