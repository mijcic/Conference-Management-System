import mongoose from "mongoose";

const Schema = mongoose.Schema;

let Oblast = new Schema({
  naziv: {
    type: String,
  }
});

export default mongoose.model("OblastModel", Oblast, "oblasti");