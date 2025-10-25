import mongoose from "mongoose";

const repositoryInsightSchema = new mongoose.Schema({
  repositoryName: {
    type: String,
    required: true,
    unique: true,
  },
  repositoryOwner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  views: {
    type: Number,
    default: 0,
  },
},{ timestamps: true });

export const RepositoryInsight = mongoose.model(
  "RepositoryInsight",
  repositoryInsightSchema
);
