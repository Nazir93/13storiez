import { getCompleteLookByProductId } from "../models/CompleteLook.js";
import { asyncHandler } from "../utils/errors.js";

export const getCompleteLook = asyncHandler(async (req, res) => {
  const productId = req.params.id;
  const completeLook = await getCompleteLookByProductId(productId);
  // Empty list is a valid state for the storefront
  res.status(200).json(completeLook || []);
});
