const mongoose = require("mongoose");

// Define the User schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // user must provide a name
    },
    email: {
      type: String,
      required: true,
      unique: true, // ensures no duplicate emails
    },
    password: {
      type: String,
      required: true, // must store hashed password
    },
    resetPasswordToken: String, // stores token for password reset
    resetPasswordExpire: Date, // stores expiration time for token
  },
  { timestamps: true },
); // adds createdAt and updatedAt automatically

// Export the model
module.exports = mongoose.model("User", userSchema);
