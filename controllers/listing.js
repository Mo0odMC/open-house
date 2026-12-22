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
  req.body.owner = req.session.user._id;
  if (req.body.image === "") {
    delete req.body.image;
  }
  const newListing = await Listing.create(req.body);
  res.redirect("/listings");
};
const show = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId).populate(
    "owner",
    "username",
  );
  if (!foundListing) {
    return res.render("error.ejs", { message: "Listing not found." });
  }
  res.render("listings/show.ejs", { listing: foundListing });
};
const edit = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId);
  if (!foundListing) {
    return res.render("error.ejs", { message: "Listing not found." });
  }
  if (!foundListing.owner.equals(req.session.user._id)) {
    return res.render("error.ejs", { message: "Only the owner can do this." });
  }
  res.render("listings/edit.ejs", { listing: foundListing });
};
const update = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId);
  if (!foundListing) {
    return res.render("error.ejs", { message: "Listing not found." });
  }
  if (!foundListing.owner.equals(req.session.user._id)) {
    return res.render("error.ejs", { message: "Only the owner can do this." });
  }
  if (req.body.image === "") {
    delete req.body.image;
  }
  await Listing.findByIdAndUpdate(req.params.listingId, req.body, {
    runValidators: true,
  });
  res.redirect(`/listings/${req.params.listingId}`);
};
const deleteListing = async (req, res) => {
  const foundListing = await Listing.findById(req.params.listingId);
  if (!foundListing) {
    return res.render("error.ejs", { message: "Listing not found." });
  }
  if (!foundListing.owner.equals(req.session.user._id)) {
    return res.render("error.ejs", { message: "Only the owner can do this." });
  }
  await Listing.findByIdAndDelete(req.params.listingId, req.body);
  res.redirect(`/listings`);
};

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit,
  update,
  deleteListing,
};
