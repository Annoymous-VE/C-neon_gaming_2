/**
 * Pure filtering and search helpers for NEXUS game discovery.
 * Kept framework-agnostic so they can be unit-tested directly with Node's test runner.
 */

/**
 * Filter games by selected genre id and search query.
 * @param {Array} games - Full list of game objects
 * @param {string} activeGenre - Genre id ('all' or specific genre id)
 * @param {string} searchQuery - User search input (title, genre, platform, or tag)
 * @returns {Array} Matching games
 */
export function filterGames(games, activeGenre = 'all', searchQuery = '') {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return games.filter((game) => {
    const matchesGenre =
      !activeGenre ||
      activeGenre === 'all' ||
      game.genreId === activeGenre ||
      game.tags.some((tag) => tag.toLowerCase() === activeGenre.toLowerCase());

    if (!matchesGenre) return false;
    if (!normalizedQuery) return true;

    const searchableFields = [
      game.title,
      game.genreLabel,
      game.summary,
      ...game.platforms,
      ...game.tags,
    ];

    return searchableFields.some((field) =>
      field.toLowerCase().includes(normalizedQuery)
    );
  });
}

/**
 * Find a genre object by id or quick-tag keyword.
 * @param {Array} genres
 * @param {string} genreId
 * @returns {object|null}
 */
export function findGenreById(genres, genreId) {
  return genres.find((g) => g.id === genreId) || null;
}
