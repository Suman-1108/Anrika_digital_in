const Service = require("../models/Service");
const { createCrudController } = require("./crudFactory");
const { uploadMediaAsset } = require("../services/uploadService");
const { catchAsync, sendSuccess } = require("../utils/apiResponse");

const base = createCrudController(Service, "Service", {
  searchFields: ["title", "subtitle", "description", "badge"],
  defaultSort: { order: 1, number: 1 },
  slugSource: "title",
});

const uploadServiceImage = catchAsync(async (req, res) => {
  const uploaded = await uploadMediaAsset(req.file, "anrika/services", false);
  sendSuccess(res, {
    statusCode: 201,
    message: "Service image uploaded.",
    data: uploaded,
  });
});

module.exports = {
  ...base,
  uploadServiceImage,
};
