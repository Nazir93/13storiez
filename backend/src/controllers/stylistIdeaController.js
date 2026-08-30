import {
  getStylistIdeasByProductId,
  createStylistIdea,
} from "../models/StylistIdea.js";
import { AppError, asyncHandler } from "../utils/errors.js";

export const getStylistIdeas = asyncHandler(async (req, res) => {
  const { id: productId } = req.params;
  const ideas = await getStylistIdeasByProductId(productId);

  if (!ideas || ideas.length === 0) {
    throw new AppError("Идеи от стилистов не найдены", {
      status: 404,
      code: "STYLIST_IDEAS_NOT_FOUND",
    });
  }

  res.status(200).json(ideas);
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
