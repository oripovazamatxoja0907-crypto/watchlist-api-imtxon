import { MovieService } from "../services/movie.service.js";

export class MovieController {
  movieService = new MovieService();

  handleError(res, error) {
    const status = error.status || 500;
    const message = error.status ? error.message : "Internal server error";
    res.status(status).json({ message });
  }

  create = async (req, res) => {
    try {
      const movie = await this.movieService.createMovie(req.userId, req.body);
      res.status(201).json(movie);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getAll = async (req, res) => {
    try {
      const movies = await this.movieService.getMyMovies(req.userId);
      res.status(200).json(movies);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getOne = async (req, res) => {
    try {
      const movie = await this.movieService.getMovieById(
        req.userId,
        req.params.id,
      );
      res.status(200).json(movie);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  update = async (req, res) => {
    try {
      const movie = await this.movieService.updateMovie(
        req.userId,
        req.params.id,
        req.body,
      );
      res.status(200).json(movie);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  remove = async (req, res) => {
    try {
      await this.movieService.deleteMovie(req.userId, req.params.id);
      res.status(200).json({ message: "Kino o'chirildi" });
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
