const API_URL = "https://pokeapi.co/api/v2/pokemon/";

const pokemonsList = document.getElementById("pokemon-list");

const getPokemons = async () => {
    const response = await fetch(API_URL)

    const parsedData = await response.json()

    const pokemons = parsedData.results

    return pokemons;
}

const displayPokemons = async () => {
    // Array of Pokemons
    const pokemons = await getPokemons();

    for (const pokemon of pokemons) {
        const response = await fetch(pokemon.url)
        const parsedPokemonInfo = await response.json()

        const name = pokemon.name.toUpperCase();

        const image = parsedPokemonInfo.sprites.other["official-artwork"].front_default;
        
        const experience = parsedPokemonInfo.base_experience
        

        // Vi har skapat en <div> element
        const pokemonDiv = document.createElement("div")

        pokemonDiv.classList.add("pokemon-card")

        // Vi har skapat en <img> element
        const pokemonImg = document.createElement("img")
        pokemonImg.src = image
        pokemonImg.alt = `Image of the pokemon ${name}`


        // Vi har skapat en <h3> element
        const pokemonTitle = document.createElement("h3")
        pokemonTitle.textContent = name


        // Vi har skapat en <p> Element
        pokemonExperience = document.createElement("p")
        pokemonExperience.textContent = experience


        pokemonDiv.appendChild(pokemonImg)
        pokemonDiv.appendChild(pokemonTitle)
        pokemonDiv.appendChild(pokemonExperience)

        // Lägga in elementet i HTMLen

        pokemonsList.appendChild(pokemonDiv);
        
    }
}
displayPokemons()


