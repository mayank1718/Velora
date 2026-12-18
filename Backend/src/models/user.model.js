import { model, Schema } from "mongoose";

const userSchema = new Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  contact: {
    type: Number,
    default: undefined,
  },
  password: {
    type: String,
    required: function () {
      return !this.googleId;
    },
    select: false,
  },
  role: {
    type: String,
    enum: ["buyer", "seller"],
    default: "buyer",
  },
  googleId: String,
});

userSchema.index(
  { contact: 1 },
  {
    unique: true,
    partialFilterExpression: { contact: { $type: "number" } },
  },
);

const userModel = model("users", userSchema);

export default userModel;
