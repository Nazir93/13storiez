// controllers/stylistIdeaController.js
import {
    getStylistIdeasByProductId,
    createStylistIdea,
  } from '../models/StylistIdea.js';
  
  export const getStylistIdeas = async (req, res) => {
    const { id: productId } = req.params;
  
    try {
      const ideas = await getStylistIdeasByProductId(productId);
  
      if (!ideas || ideas.length === 0) {
        return res.status(404).json({ message: 'Идеи от стилистов не найдены' });
      }
  
      res.status(200).json(ideas);
    } catch (error) {
      console.error('Ошибка получения идей от стилистов:', error);
      res.status(500).json({ message: 'Ошибка сервера' });
    }
  };
  
  export const createIdea = async (req, res) => {
    const { productId, image, title, price, colors } = req.body;
  
    try {
      const idea = await createStylistIdea(productId, image, title, price, colors);
      res.status(201).json(idea);
    } catch (error) {
      console.error('Ошибка создания идеи от стилистов:', error);
      res.status(500).json({ message: 'Ошибка сервера' });
    }
  };
  