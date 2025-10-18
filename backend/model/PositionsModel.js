const { model } = require("mongoose");

const { PositionsSchema } = require("../schema/PostionsSchema");

const PositionsModel = new model("position", PositionsSchema);

module.exports = { PositionsModel };