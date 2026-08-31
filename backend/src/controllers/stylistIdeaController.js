import {
  getStylistIdeasByProductId,
  createStylistIdea,
} from "../models/StylistIdea.js";
import { asyncHandler } from "../utils/errors.js";

export const getStylistIdeas = asyncHandler(async (req, res) => {
  const { id: productId } = req.params;
  const ideas = await getStylistIdeasByProductId(productId);
  res.status(200).json(ideas || []);
});

export const createIdea = asyncHandler(async (req, res) => {
  const { productId, image, title, price, colors } = req.body;
  const idea = await createStylistIdea(
    productId,
    image,
    title,
    String(price),
    colors
  );
  res.status(201).json(idea);
});
