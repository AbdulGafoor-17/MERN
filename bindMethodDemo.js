// Bind Method
const movieInfo = {
  movieDetails: function () {
    return this.heroName + " " + this.vName;
  },
};
const pushpa = {
  heroName: "Allu Arjun",
  vName: "fahadh faasil",
};
let res = movieInfo.movieDetails.bind(pushpa);
console.log(res());
