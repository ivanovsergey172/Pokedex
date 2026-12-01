const BASE_URL = "https://pokeapi.co/api/v2/";

let pokemon = [];
let pokemonGallery = document.getElementById("pokemon_gallery");
let currentPokemonIndex = 0;

async function fetchPokemon() {
    let response = await fetch(BASE_URL + "pokemon?limit=20");
    let responseAsJson = await response.json();

    for (let i = 0; i < responseAsJson.results.length; i++) {
        let pokemonResponse = await fetch(responseAsJson.results[i].url);
        let pokemonAsJson = await pokemonResponse.json();

        pokemon.push(pokemonAsJson);
    }

    console.log(pokemon);
    renderPokemon();
}

function getPokemonTemplate(pokemon, index) {
    return `
        <div class="pokemon_card">
            <button onclick="openPokemon(${index})">
                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
                <span>#${String(pokemon.id).padStart(3, "0")}</span>
                <span>${pokemon.name}</span>
            </button>
        </div>
    `;
}

function renderPokemon() {
    pokemonGallery.innerHTML = "";

    for (let i = 0; i < pokemon.length; i++) {
        pokemonGallery.innerHTML += getPokemonTemplate(pokemon[i], i);
    }
}

function openPokemon(index) {
    let dialogRef = document.getElementById("pokemonDialog");

    dialogRef.showModal();

    currentPokemonIndex = index;

    updatePokemonDialog();
}

function updatePokemonDialog() {
    let dialogImg = document.getElementById("pokemon-dialog-img");
    let dialogTitle = document.getElementById("pokemon-dialog-title");

    dialogImg.src = pokemon[currentPokemonIndex].sprites.front_default;

    dialogTitle.textContent = pokemon[currentPokemonIndex].name;
}

function closePokemonDialog() {
    document.getElementById("pokemonDialog").close();
}