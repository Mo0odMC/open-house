const Listing = require("../models/listing");

let listing = (req, res) => {
  res.render("listings/index.ejs");
};

let showNewForm = (req, res) => {
  res.render("listings/new.ejs");
};
module.exports = { listing, showNewForm };
