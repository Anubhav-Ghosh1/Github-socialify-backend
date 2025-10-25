import { Request, Response } from "express";
import fetch from "node-fetch";
import { RepoData } from "../types/card.types.js";
import { galaxyTemplate } from "../templates/galaxy.template.js";
import { plusTemplate } from "../templates/plus.template.js";
import dotenv from "dotenv";
dotenv.config();

const getRepoCard = async (req: Request, res: Response) => {
  const { owner, repo, style, selectedFields } = req.params;
  let selectedFieldsArray: string[] = [];
  if (selectedFields) {
    selectedFieldsArray = selectedFields.split(",");
  }
  const GITHUB_API_BASE_URL = process.env.GITHUB_API_BASE_URL || "";
  try {
    const apiUrl = `${GITHUB_API_BASE_URL}/${owner}/${repo}`;
    const response = await fetch(apiUrl);

    if (!response.ok) {
      res.status(404).send(`<svg xmlns="http://www.w3.org/2000/svg">
        <text x="10" y="20" fill="red">Repo not found</text></svg>`);
      return;
    }

    const repoData = (await response.json()) as RepoData;
    const fullName = repoData.full_name || "";
    const description = repoData.description || "";
    const starCount = repoData.stargazers_count || 0;
    const forkCount = repoData.forks_count || 0;
    const language = repoData.language || "N/A";
    const issues = repoData.open_issues || 0;

    switch (style) {
      case "galaxy":
        var svg = galaxyTemplate(
          fullName,
          description,
          starCount,
          forkCount,
          issues,
          selectedFieldsArray
        );
        break;
      case "plus":
        var svg = plusTemplate(
          fullName,
          description,
          starCount,
          forkCount,
          issues,
          selectedFieldsArray
        );
        break;
      default:
        res.status(400).send(`<svg xmlns="http://www.w3.org/2000/svg">
          <text x="10" y="20" fill="red">Invalid style</text></svg>`);
        return;
    }

    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate");
    res.status(200).send(svg);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send(`<svg xmlns="http://www.w3.org/2000/svg">
      <text x="10" y="20" fill="red">Internal Server Error</text></svg>`);
  }
};

export { getRepoCard };
