const { AppError, catchAsync, sendSuccess, buildPaginationQuery } = require("../utils/apiResponse");

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function createCrudController(Model, resourceName, options = {}) {
  const {
    searchFields = ["title", "name"],
    publicStatusFilter = { status: "published" },
    defaultSort = { order: 1, createdAt: -1 },
    slugSource = null,
    populate = null,
  } = options;

  const getAll = catchAsync(async (req, res) => {
    const { page, limit, skip, sort } = buildPaginationQuery(req.query);
    const filter = {};

    const isAdmin = Boolean(req.user);
    if (!isAdmin && publicStatusFilter) {
      Object.assign(filter, publicStatusFilter);
    } else if (req.query.status && req.query.status !== "all") {
      filter.status = req.query.status;
    }

    if (req.query.category && req.query.category !== "all") {
      filter.category = req.query.category;
    }

    if (req.query.search && String(req.query.search).trim()) {
      const q = String(req.query.search).trim();
      filter.$or = searchFields.map((field) => ({
        [field]: { $regex: q, $options: "i" },
      }));
    }

    const finalSort = req.query.sortBy ? sort : defaultSort;

    let query = Model.find(filter).sort(finalSort).skip(skip).limit(limit);
    if (populate) query = query.populate(populate);

    const [items, total] = await Promise.all([query.lean(), Model.countDocuments(filter)]);

    sendSuccess(res, {
      message: `${resourceName} retrieved successfully.`,
      data: items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit) || 1,
      },
    });
  });

  const getOne = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
    const criteria = isObjectId ? { _id: id } : { slug: id };

    if (!req.user && publicStatusFilter) {
      Object.assign(criteria, publicStatusFilter);
    }

    let query = Model.findOne(criteria);
    if (populate) query = query.populate(populate);
    const item = await query.lean();

    if (!item) {
      return next(new AppError(`${resourceName} record not found.`, 404));
    }

    sendSuccess(res, { message: `${resourceName} found.`, data: item });
  });

  const createOne = catchAsync(async (req, res) => {
    const body = { ...req.body };
    if (slugSource && !body.slug && body[slugSource]) {
      body.slug = `${slugify(body[slugSource])}-${Math.random().toString(36).slice(2, 6)}`;
    }
    if (req.user && Model.schema.path("createdBy")) {
      body.createdBy = req.user._id;
    }
    const created = await Model.create(body);
    sendSuccess(res, {
      statusCode: 201,
      message: `${resourceName} created successfully.`,
      data: created,
    });
  });

  const updateOne = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
    const criteria = isObjectId ? { _id: id } : { slug: id };

    const updated = await Model.findOneAndUpdate(criteria, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return next(new AppError(`${resourceName} record not found.`, 404));
    }

    sendSuccess(res, {
      message: `${resourceName} updated successfully.`,
      data: updated,
    });
  });

  const deleteOne = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
    const criteria = isObjectId ? { _id: id } : { slug: id };

    const deleted = await Model.findOneAndDelete(criteria);
    if (!deleted) {
      return next(new AppError(`${resourceName} record not found.`, 404));
    }

    sendSuccess(res, { message: `${resourceName} deleted successfully.` });
  });

  return { getAll, getOne, createOne, updateOne, deleteOne };
}

module.exports = { createCrudController, slugify };
