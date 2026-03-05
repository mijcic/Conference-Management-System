import mongoose from "mongoose";

const Schema = mongoose.Schema;

let ResetToken = new Schema({
  korisnicko_ime: {
    type: String,
  },
  token: {
    type: String,
  },
  expireAt: {
    type: Date,
  }
});

ResetToken.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("ResetTokenModel", ResetToken, "reset_token");