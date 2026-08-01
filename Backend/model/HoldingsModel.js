const { model } = require("mongoose");

const { HoldingsSchema } = require('../Schemas/HoldingsSchema');

const HoldingsModel = new model("Holdings", HoldingsSchema);

module.exports = { HoldingsModel };

