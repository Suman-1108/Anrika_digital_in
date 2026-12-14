const FAQ = require("../models/FAQ");
const { createCrudController } = require("./crudFactory");

module.exports = createCrudController(FAQ, "FAQ", {
  searchFields: ["question", "answer", "category"],
  defaultSort: { order: 1, createdAt: -1 },
});
