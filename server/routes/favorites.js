const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/favorites — Get user's favorites
router.get('/', auth, async (req, res) => {
  try {
    res.json({ favorites: req.user.favorites });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/favorites — Add movie to favorites
router.post('/', auth, async (req, res) => {
  try {
    const { movieId } = req.body;

    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required.' });
    }

    // Check if already favorited
    if (req.user.favorites.includes(movieId)) {
      return res.status(400).json({ message: 'Movie already in favorites.' });
    }

    req.user.favorites.push(movieId);
    await req.user.save();

    res.json({
      message: 'Movie added to favorites',
      favorites: req.user.favorites,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE /api/favorites/:movieId — Remove movie from favorites
router.delete('/:movieId', auth, async (req, res) => {
  try {
    const movieId = parseInt(req.params.movieId);

    const index = req.user.favorites.indexOf(movieId);
    if (index === -1) {
      return res.status(404).json({ message: 'Movie not found in favorites.' });
    }

    req.user.favorites.splice(index, 1);
    await req.user.save();

    res.json({
      message: 'Movie removed from favorites',
      favorites: req.user.favorites,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
