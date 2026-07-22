
import { readFile } from "fs/promises";

async function loadData() {

    const [movieData, actorsData, cinemasData] =
    await Promise.all([
        readFile("movie.json", "utf-8"),
        readFile("actors.json", "utf-8"),
        readFile("cinemas.json", "utf-8")
    ]);

    const movieInfo = JSON.parse(movieData)
    const actorsInfo = JSON.parse(actorsData)
    const cinemasInfo = JSON.parse(cinemasData)

    displayInfo(movieInfo, actorsInfo, cinemasInfo)
}

function displayInfo (movieInfo, actorsInfo, cinemasInfo){
    console.log(`Title: ${movieInfo.title}`)
    console.log(`There are ${actorsInfo.length} actors in this movie`)
    console.log(`This movie is currently showing in ${cinemasInfo.length} Cinemas`)
}

loadData()