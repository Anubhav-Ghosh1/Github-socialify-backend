import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt, { SignOptions } from "jsonwebtoken";
dotenv.config();

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET!;

const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || "1h";
const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY || "7d";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  repositories?: mongoose.Types.ObjectId[];
  refreshToken?: string;
  generateAccessToken?: () => string;
  generateRefreshToken?: () => string;
  isPasswordCorrect?: (password: string) => Promise<boolean>;
}

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    repositories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RepositoryInsight",
      },
    ],
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  // why we used function instead of arrow function because arrow function does not have this content and function has this context

  if (!this.isModified("password")) {
    return next();
    // if this was not here the password will be saved each time there is some changes occur in the user
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPasswordCorrect = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function (): string {
  // 3. Explicitly type this object as SignOptions
  const opts: SignOptions = {
    expiresIn: ACCESS_TOKEN_EXPIRY as SignOptions["expiresIn"],
  };
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      username: this.username,
    },
    ACCESS_TOKEN_SECRET,
    opts
  );
};

userSchema.methods.generateRefreshToken = function (): string {
  const opts: SignOptions = {
    expiresIn: REFRESH_TOKEN_EXPIRY as SignOptions["expiresIn"],
  };
  return jwt.sign({ _id: this._id }, REFRESH_TOKEN_SECRET, opts);
};

export const User = mongoose.model<IUser>("User", userSchema);
