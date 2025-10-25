import { RepositoryInsight } from "../models/repository.insight.model";
import { User } from "../models/user.model";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Request, Response } from "express";
import { ApiResponse } from "../utils/ApiResponse";
import mongoose from "mongoose";
interface repositoryInsightRequest extends Request {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  user?: any;
}
const createOrUpdateRepositoryInsight = asyncHandler(
  async (req: repositoryInsightRequest, res: Response) => {
    const { repoURL } = req.params;

    try {
      const user = await User.findById(req._id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const updatedEntry = await RepositoryInsight.findOneAndUpdate(
        { repositoryName: repoURL, repositoryOwner: user._id },
        { $inc: { views: 1 } },
        { new: true, upsert: true }
      );
      if (!updatedEntry) {
        return res
          .status(500)
          .json({ message: "Failed to create or update repository insight" });
      }
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            `repository ${repoURL} updated/created successfully`,
            "Repository insight updated successfully"
          )
        );
    } catch (error) {
      console.error("Error in creating/updating repository insight:", error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  }
);

const getInsights = asyncHandler(
  async (req: repositoryInsightRequest, res: Response) => {
    try {
      const getUserDetails = await User.findById(req._id);
      if (!getUserDetails) {
        return res.status(404).json(new ApiResponse(404, {}, "User not found"));
      }
      let repositoryInsights = getUserDetails.repositories?.map(
        async (repoId) => {
          const repoInsight = await RepositoryInsight.findById(repoId).select(
            "-repositoryName -views"
          );
          return repoInsight;
        }
      );

      if (!repositoryInsights) {
        return res
          .status(404)
          .json(new ApiResponse(404, {}, "No repository insights found"));
      }

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            repositoryInsights,
            "Repository insights fetched successfully"
          )
        );
    } catch (e) {
      return res
        .status(500)
        .json(new ApiResponse(500, {}, "Internal Server Error"));
    }
  }
);

const deleteRepository = asyncHandler(
  async (req: repositoryInsightRequest, res: Response) => {
    const { repoId } = req.params;

    try {
      const user = await User.findById(req._id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const repoIndex = user.repositories?.indexOf(
        new mongoose.Types.ObjectId(repoId)
      );
      if (repoIndex === -1 || repoIndex === undefined) {
        return res
          .status(404)
          .json({ message: "Repository not found in user's list" });
      }

      user.repositories?.splice(repoIndex, 1);
      await user.save();

      await RepositoryInsight.findByIdAndDelete(repoId);

      return res
        .status(200)
        .json(new ApiResponse(200, {}, "Repository deleted successfully"));
    } catch (error) {
      console.error("Error in deleting repository:", error);
      return res
        .status(500)
        .json(new ApiResponse(500, {}, "Internal Server Error"));
    }
  }
);

export { createOrUpdateRepositoryInsight, getInsights, deleteRepository };
