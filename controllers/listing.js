const Listing = require("../models/listing");

const index = async (req, res) => {
  const allListings = await Listing.find();
  console.log(allListings);
  res.render("listings/index.ejs", { listings: allListings });
};

let showNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

const create = async (req, res) => {
  if (req.body.image === "") {
    delete req.body.image;
  }
  const newListing = await Listing.create(req.body);
  res.redirect("/listings");
};
const show = (req, res) => {
  res.render("listings/show.ejs");
};
module.exports = { index, showNewForm, create, show };
