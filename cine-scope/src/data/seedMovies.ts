export interface MovieSummary {
     imdbID: string
     Title: string
     Year: string
     Type: string
     Poster: string
   }
   export const seedMovies: MovieSummary[] = [
     {
       imdbID: "tt1375666",
       Title: "Inception",
       Year: "2010",
       Type: "movie",
       Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
     },
     {
       imdbID: "tt0468569",
       Title: "The Dark Knight",
       Year: "2008",
       Type: "movie",
       Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
     },
     {
       imdbID: "tt0816692",
       Title: "Interstellar",
       Year: "2014",
       Type: "movie",
       Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktNjIxOC00MjU1LTkxOTAtM2M5YzJhODQ2NzFhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
     },
     {
       imdbID: "tt6764704",
       Title: "Parasite",
       Year: "2019",
       Type: "movie",
       Poster: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00OTY0NWEwZjgtZjFhZjYwYjBhMTA2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
     },
     {
       imdbID: "tt0245429",
       Title: "Spirited Away",
       Year: "2001",
       Type: "movie",
       Poster: "https://m.media-amazon.com/images/M/MV5BMjEyNzQwODc2Nl5BMl5BanBnXkFtZTcwMDU2NjgyMg@@._V1_SX300.jpg",
     },
     {
       imdbID: "tt0944947",
       Title: "Game of Thrones",
       Year: "2011-2019",
       Type: "series",
       Poster: "https://m.media-amazon.com/images/M/MV5BYWZ4YmM3ZDItNWY2Ni00ZTZkLThiZTItN2I0M2I1ODI2ZWFjXkEyXkFqcGdeQXVyNTI4MzE4MDU@._V1_SX300.jpg",
     },
   ]