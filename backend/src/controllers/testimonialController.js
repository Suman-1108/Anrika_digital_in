const Testimonial = require("../models/Testimonial");
const { createCrudController } = require("./crudFactory");

module.exports = createCrudController(Testimonial, "Testimonial", {
  searchFields: ["quote", "author", "brand", "category"],
  defaultSort: { order: 1, createdAt: -1 },
});
