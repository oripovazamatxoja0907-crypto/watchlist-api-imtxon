import { readFile, writeFile } from "../utils/file-system.js";

const createError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};
const isEmpty = (value) => typeof value !== "string" || !value.trim();
export class MovieService {
  async createMovie(userId, body) {
    const { title, genre, year } = body ?? {};
    const currentYear = new Date().getFullYear();

    if (isEmpty(title) || isEmpty(genre)) {
      throw createError(400, "title va genre majburiy");
    }
    if (!Number.isInteger(year) || year < 1900 || year > currentYear) {
      throw createError(
        400,
        `year 1900 dan ${currentYear} gacha butun son bo'lishi kerak`,
      );
    }

    const movies = await readFile("movies.json");

    const isDuplicate = movies.some(
      (movie) =>
        movie.userId === userId &&
        movie.title.toLowerCase() === title.trim().toLowerCase(),
    );

    if (isDuplicate) {
      throw createError(409, "Bunday nomli kino bor");
    }
    const newMovie = {
      id: Date.now(),
      userId,
      title: title.trim(),
      genre: genre.trim(),
      year,
      watched: false,
    };
    movies.push(newMovie);
    await writeFile("movies.json", movies);
    return newMovie;
  }

  async getMyMovies(userId) {
    const movies = await readFile("movies.json");
    return movies.filter((movie) => movie.userId === userId);
  }

  findOwnedMovie(movies, userId, id) {
    const movie = movies.find((item) => item.id === Number(id));

    if (!movie) {
      throw createError(404, "Kino topilmadi");
    }

    if (movie.userId !== userId) {
      throw createError(403, "Bu kino sizga tegishli emas");
    }

    return movie;
  }

  async getMovieById(userId, id) {
    const movies = await readFile("movies.json");
    return this.findOwnedMovie(movies, userId, id);
  }

  async updateMovie(userId, id, body) {
    const movies = await readFile("movies.json");
    const movie = this.findOwnedMovie(movies, userId, id);

    const { title, genre, year, watched } = body ?? {};
    const currentYear = new Date().getFullYear();
    const hasAnyField = [title, genre, year, watched].some(
      (value) => value !== undefined,
    );

    if (!hasAnyField) {
      throw createError(400, "Yangilash uchun kamida bitta maydon kerak");
    }

    if (title !== undefined && isEmpty(title)) {
      throw createError(400, "title bo'sh bo'lmasligi kerak");
    }

    if (genre !== undefined && isEmpty(genre)) {
      throw createError(400, "genre bo'sh bo'lmasligi kerak");
    }

    if (
      year !== undefined &&
      (!Number.isInteger(year) || year < 1900 || year > currentYear)
    ) {
      throw createError(
        400,
        `year 1900 dan ${currentYear} gacha butun son bo'lishi kerak`,
      );
    }

    if (watched !== undefined && typeof watched !== "boolean") {
      throw createError(400, "watched true yoki false bo'lishi kerak");
    }

    if (title !== undefined) {
      const isDuplicate = movies.some(
        (item) =>
          item.userId === userId &&
          item.id !== movie.id &&
          item.title.toLowerCase() === title.trim().toLowerCase(),
      );

      if (isDuplicate) {
        throw createError(409, "Bunday nomli kino bor");
      }

      movie.title = title.trim();
    }

    if (genre !== undefined) movie.genre = genre.trim();
    if (year !== undefined) movie.year = year;
    if (watched !== undefined) movie.watched = watched;

    await writeFile("movies.json", movies);
    return movie;
  }

  async deleteMovie(userId, id) {
    const movies = await readFile("movies.json");
    const movie = this.findOwnedMovie(movies, userId, id);

    const updatedMovies = movies.filter((item) => item.id !== movie.id);
    await writeFile("movies.json", updatedMovies);
  }
}