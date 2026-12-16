import test from 'node:test';
import assert from 'node:assert/strict';
import { filterGames, findGenreById } from '../src/utils/gameFilters.js';
import { GAMES, GENRES, DRIFT_WALL_GAMES, HUB_CARDS } from '../src/data/nexusData.js';

test('hub cards contain 7 gamer & developer entries with local images', () => {
  assert.equal(HUB_CARDS.length, 7);
  for (const card of HUB_CARDS) {
    assert.ok(card.title && card.image.startsWith('/images/hub/'));
  }
});

test('drift wall has 18 game tiles with local artwork paths', () => {
  assert.ok(DRIFT_WALL_GAMES.length >= 18, `Expected >= 18 drift wall games, got ${DRIFT_WALL_GAMES.length}`);
  for (const item of DRIFT_WALL_GAMES) {
    assert.ok(item.title && item.image.startsWith('/images/wall/'));
  }
});

test('catalog has at least 14 games and at least 2 per genre', () => {
  assert.ok(GAMES.length >= 14, `Expected >= 14 games, got ${GAMES.length}`);
  for (const genre of GENRES) {
    const count = filterGames(GAMES, genre.id, '').length;
    assert.ok(count >= 2, `Expected >= 2 games in ${genre.id}, got ${count}`);
  }
});

test('filterGames returns all games when genre is "all" and query is empty', () => {
  const result = filterGames(GAMES, 'all', '');
  assert.equal(result.length, GAMES.length);
});

test('filterGames filters accurately by genreId', () => {
  const rpgGames = filterGames(GAMES, 'rpg-fantasy', '');
  assert.equal(rpgGames.length, 2);
  assert.ok(rpgGames.some((g) => g.id === 'eclipse-blade'));
  assert.ok(rpgGames.some((g) => g.id === 'astral-crown'));
});

test('filterGames filters by search query across title, platform, and tags', () => {
  const byTitle = filterGames(GAMES, 'all', 'aether');
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].title, 'Aether Protocol');

  const byPlatform = filterGames(GAMES, 'all', 'Switch');
  assert.equal(byPlatform.length, 3);
});

test('findGenreById resolves valid genre and returns null for unknown', () => {
  assert.equal(findGenreById(GENRES, 'indie')?.title, 'Indie Games');
  assert.equal(findGenreById(GENRES, 'non-existent'), null);
});
