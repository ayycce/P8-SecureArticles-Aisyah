const Article = require("../repositories/articles.repo");

async function getAllArticles(query) {
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 10);
  const skip = (page - 1) * limit;

  const filter = {};

  // Filter status (draft/published)
  if (query.status) filter.status = query.status;

  // Filter tag
  if (query.tag) filter.tags = query.tag;

  // Search keyword di title atau content
  if (query.q) {
    filter.$or = [
      { title: { $regex: query.q, $options: "i" } }, // 'i' artinya case-insensitive (huruf besar/kecil sama aja)
      { content: { $regex: query.q, $options: "i" } },
    ];
  }

  const sortBy = query.sortBy || "createdAt";
  const order = query.order === "asc" ? 1 : -1;

  const articles = await Article.find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ [sortBy]: order });

  const total = await Article.countDocuments(filter);

  return {
    page,
    limit,
    total,
    results: articles,
  };
}

async function createArticle(data, user) {
  const article = new Article({
    ...data,
    author: user.email, // Set otomatis dari token JWT
    authorId: user.id,  // Set otomatis ID user
  });
  return await article.save();
}

async function updateArticle(id, data, user) {
  const article = await Article.findById(id);
  if (!article) return null;

  // Cek: Apakah user adalah pemilik ATAU admin?
  const isOwner = article.authorId === user.id;
  const isAdmin = user.role === "admin";

  if (!isOwner && !isAdmin) {
    const err = new Error("Forbidden: not owner");
    err.statusCode = 403;
    throw err;
  }

  Object.assign(article, data);
  return await article.save();
}

async function deleteArticle(id) {
  return await Article.findByIdAndDelete(id);
}

module.exports = { getAllArticles, createArticle, updateArticle, deleteArticle };