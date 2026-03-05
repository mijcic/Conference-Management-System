"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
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
exports.default = mongoose_1.default.model("ResetTokenModel", ResetToken, "reset_token");
