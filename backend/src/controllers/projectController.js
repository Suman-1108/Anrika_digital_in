const Project = require("../models/Project");
const { createCrudController } = require("./crudFactory");
const { uploadMediaAsset } = require("../services/uploadService");
const { catchAsync, sendSuccess } = require("../utils/apiResponse");

const base = createCrudController(Project, "Project", {
  searchFields: ["title", "client", "categoryLabel", "description"],
  defaultSort: { featured: -1, createdAt: -1 },
  slugSource: "title",
  populate: "industry",
});

const uploadProjectImage = catchAsync(async (req, res) => {
  const uploaded = await uploadMediaAsset(req.file, "anrika/portfolio", false);
  sendSuccess(res, {
    statusCode: 201,
    message: "Project image uploaded.",
    data: uploaded,
  });
});

module.exports = {
  ...base,
  uploadProjectImage,
};
