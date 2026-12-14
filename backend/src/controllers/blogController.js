const Blog = require("../models/Blog");
const { createCrudController } = require("./crudFactory");
const { uploadMediaAsset } = require("../services/uploadService");
const { catchAsync, sendSuccess } = require("../utils/apiResponse");

const base = createCrudController(Blog, "Blog", {
  searchFields: ["title", "excerpt", "category", "authorName"],
  defaultSort: { publishedAt: -1, createdAt: -1 },
  slugSource: "title",
  populate: "author",
});

const uploadBlogImage = catchAsync(async (req, res) => {
  const uploaded = await uploadMediaAsset(req.file, "anrika/blogs", false);
  sendSuccess(res, {
    statusCode: 201,
    message: "Blog featured image uploaded.",
    data: uploaded,
  });
});

module.exports = {
  ...base,
  uploadBlogImage,
};
