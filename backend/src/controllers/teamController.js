const TeamMember = require("../models/TeamMember");
const { createCrudController } = require("./crudFactory");
const { uploadMediaAsset } = require("../services/uploadService");
const { catchAsync, sendSuccess } = require("../utils/apiResponse");

const base = createCrudController(TeamMember, "TeamMember", {
  searchFields: ["name", "role", "department", "office"],
  defaultSort: { order: 1, createdAt: -1 },
});

const uploadTeamAvatar = catchAsync(async (req, res) => {
  const uploaded = await uploadMediaAsset(req.file, "anrika/team", false);
  sendSuccess(res, {
    statusCode: 201,
    message: "Team avatar uploaded.",
    data: uploaded,
  });
});

module.exports = {
  ...base,
  uploadTeamAvatar,
};
