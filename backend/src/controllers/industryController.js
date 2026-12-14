const Industry = require("../models/Industry");
const { createCrudController } = require("./crudFactory");

module.exports = createCrudController(Industry, "Industry", {
  searchFields: ["name", "description"],
  defaultSort: { order: 1, name: 1 },
  slugSource: "name",
});
