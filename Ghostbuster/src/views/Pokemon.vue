<template>

  <div v-if="isSparkling" class="champagne-screen">
    <span class="bubble b1"></span>
    <span class="bubble b2"></span>
    <span class="bubble b3"></span>
    <span class="bubble b4"></span>
    <span class="bubble b5"></span>
    <span class="bubble b6"></span>
    <span class="bubble b7"></span>
    <span class="bubble b8"></span>
    <span class="bubble b9"></span>
    <span class="bubble b10"></span>
    <span class="bubble b11"></span>
    <span class="bubble b12"></span>
    <span class="bubble b13"></span>
    <span class="bubble b14"></span>
    <span class="bubble b15"></span>
  </div>

  <span
    class="z-11 text-rotate text-7xl leading-[2] bg-blue-300/40 hover:bg-indigo-200/40 border border-slate-400/18 flex justify-center">
    <span class="justify-items-center text-yellow-200">
      <span class="hover:text-primary cursor-pointer">P O K E M O N</span>
      <span class="hover:text-primary cursor-pointer">P O C K E T - M O N S T E R</span>
      <span class="hover:text-blue-800 cursor-pointer">Pokemon</span>
      <span class="hover:text-blue-800 cursor-pointer">Pocket-Monster</span>
      <span class="hover:text-indigo-700 cursor-pointer">POKEMON</span>
      <span class="hover:text-indigo-700 cursor-pointer">POCKET-MONSTER</span>
    </span>
  </span>

  <!-- Background image -->
  <div class="hero min-h-screen" :style="{ backgroundImage: `url(${bgImage})` }">

    <div class="hero-overlay">

    </div>

    <div class="hero-content flex justify-center ">
      <div name="cardB" class="pokecard my-12 mx-2 cursor-pointer perspective-[1000px]" @mousemove="moveCard"
        @mouseleave="resetCard">
        <div class="card card-dash 
          w-200 bg-base-100/65 
          border border-slate-700/35 
          shadow-2xl shadow-blue-800/20 
          transition-transform 
          duration-200 relative 
          overflow-hidden 
          random-shine" :style="cardStyle">
          <div class="card-body min-w-md max-w-md mx-auto items-center text-center relative z-10">
            <img :src="pokedex" alt="Pokemon Logo" class="w-90 mx-auto saturate-160 scale-110 hover:saturate-200 hover:scale-130" />
            <div class="grid grid-cols-3 gap-6 items-center justify-items-center">
              <img :src="pikachu" alt="Pikachu" class="w-30 h-30 object-contain hover:saturate-200" />
              <a href="https://youtu.be/51ta3WGXi5k"> <img :src="mewtwo" alt="Mewtwo" class="w-45 h-45 object-contain transition duration-300 hover:saturate-200 hover:brightness-125 hover:hue-rotate-60 hover:scale-110 hover:saturate-240"/></a>
              <img :src="pikachu" alt="Pikachu" class="w-30 h-30 object-contain hover:saturate-200" />
            </div>

            <div class="h-px w-full bg-slate-500/30 my-4"></div>

            <div class="mt-2 w-160">
              <p v-if="loading" class="text-lg">
                Chargement des Pokémon...
              </p>

              <p v-else-if="error" class="text-error">
                {{ error }}
              </p>

              <div v-else class="grid grid-cols-3 gap-5 max-h-100 w-170 overflow-y-auto p-0">
                <a v-for="pokemon in pokemons" :key="pokemon.id" :href="getPokemonWikipediaUrl(pokemon.name)"
                  target="_blank" rel="noopener noreferrer" class="perspective-[800px] no-underline text-base-content"
                  @mousemove="movePokemonCard($event, pokemon.id)" @mouseleave="resetPokemonCard(pokemon.id)">
                  <div class="card bg-base-200/70 
                      shadow-md p-3 
                      items-center 
                      text-center 
                      transition-transform duration-150 
                      hover:bg-amber-50" :style="pokemonCardStyles[pokemon.id]">
                    <img :src="pokemon.image" :alt="pokemon.name" class="w-20 h-20 scale-140 object-contain pokemon-img" />

                    <h2 class="font-bold capitalize">
                      #{{ pokemon.id }} {{ pokemon.name }}
                    </h2>

                    <p class="text-sm opacity-75">
                      Type: {{ pokemon.type }}
                    </p>
                  </div>
                </a>

              </div>
            </div>
            <button @click="ouvrirModalAvecSparkle" class="btn btn-primary mx-auto">
              Chercher un Pokemon
            </button>
            <dialog id="my_modal_1" class="modal  flex justify-center">
              <div class="modal-box bg-neutral-50/82 hover:bg-zinc-50/98">
                <h3 class="text-lg font-bold">Trouve ton Pokemon !</h3>
                <p class="py-4 text-zinc-500/86">Press Echap ou click sur Close pour fermer</p>
                <fieldset class="fieldset flex justify-center">
                  <legend class="fieldset-legend text-bold">Tape le nom du Pokemon</legend>
                  <input v-model="trouve" type="text" class="input border border-2/80 hover:bg-sky-50/97" placeholder="Mewtwo" />

                </fieldset>
                <button type="button" @click="trouver" class="btn btn-primary mt-4">
                  Trouver
                </button>

                <p v-if="messageErreur" class="text-slate-500/87 mt-4">
                  {{ messageErreur }}
                </p>

                <a v-if="pokemonTrouve" :href="getPokemonWikipediaUrl(pokemonTrouve.name)"
                  class="card bg-neutral-50/80 hover:bg-amber-50/76 border border-slate-400/25  shadow-xl p-4 items-center text-center mt-4">
                  <img :src="pokemonTrouve.image" :alt="pokemonTrouve.name" class="w-28 h-28 object-contain" />

                  <h2 class="font-bold capitalize text-xl">
                    #{{ pokemonTrouve.id }} {{ pokemonTrouve.name }}
                  </h2>

                  <p class="text-sm opacity-75">
                    Type: {{ pokemonTrouve.type }}
                  </p>


                </a>
                <div class="modal-action">
                  <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn btn-error flex justify-center">Close</button>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>









<script setup lang="js">
// const api pokemon
import { ref, onMounted } from 'vue'
const pokemons = ref([])
const loading = ref(false)
const error = ref('')

// img pokemon card
import pokemonLogo from '../assets/pokemon-logo-vector.png'
import pokedex from '../assets/Pokedex.png'
import pokemonGrand from '../assets/PokemonGrand.png'
import mewtwo from '../assets/mewtwo.png'
import pikachu from '../assets/pikachu.png'
import quelPokemon from '../assets/quelPokemon.webp'
import bgImage from '../assets/lugiaOcean.webp'

// ---------------------------
// Ajout films
// ---------------------------



// ---------------------------
// Mouvement carte 3D
// ---------------------------

const cardStyle = ref({
  transform: 'rotateX(0deg) rotateY(0deg)'
})

function moveCard(event) {
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  const centerX = rect.width / 2
  const centerY = rect.height / 2

  const rotateX = ((y - centerY) / centerY) * -10
  const rotateY = ((x - centerX) / centerX) * 10

  cardStyle.value = {
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }
}

function resetCard() {
  cardStyle.value = {
    transform: 'rotateX(0deg) rotateY(0deg)'
  }
}
//---------------------------------------------
// étincelles onclick
//-------------------------------------------

const isSparkling = ref(false)

function ouvrirModalAvecSparkle() {
  isSparkling.value = true

  setTimeout(() => {
    document.getElementById("my_modal_1").showModal()
  }, 1200)

  setTimeout(() => {
    isSparkling.value = false
  }, 1600)
}

//--------------------------------------------------
// fetch api pokemon
//--------------------------------------------------

async function fetchPokemon() {
  loading.value = true
  error.value = ''

  try {
    const promises = []

    for (let i = 1; i <= 150; i++) {
      const url = `https://pokeapi.co/api/v2/pokemon/${i}`
      promises.push(fetch(url).then((res) => res.json()))
    }

    const results = await Promise.all(promises)

    pokemons.value = results.map((result) => ({
      name: result.name,
      image: result.sprites.front_default,
      type: result.types.map((type) => type.type.name).join(', '),
      id: result.id,
    }))
  } catch (err) {
    error.value = 'Impossible de charger les Pokémon.'
    console.error(err)
  } finally {
    loading.value = false
  }
}
onMounted(() => {
  fetchPokemon()
})

const pokemonCardStyles = ref({})

function movePokemonCard(event, pokemonId) {
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  const centerX = rect.width / 2
  const centerY = rect.height / 2

  const rotateX = ((y - centerY) / centerY) * -12
  const rotateY = ((x - centerX) / centerX) * 12

  pokemonCardStyles.value[pokemonId] = {
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }
}

function resetPokemonCard(pokemonId) {
  pokemonCardStyles.value[pokemonId] = {
    transform: 'rotateX(0deg) rotateY(0deg)'
  }
}

// -------------------------------------------------------------
//                       Lien Bulbapedia
//--------------------------------------------------------------

function getPokemonWikipediaUrl(name) {
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1)

  return `https://bulbapedia.bulbagarden.net/wiki/${formattedName}_(Pokémon)`
}

//-------------------------------------------------------------------------
// fonction chercher pokemon
//-------------------------------------------------------------------------
const trouve = ref("")
const pokemonTrouve = ref(null)
const messageErreur = ref("")

function trouver() {
  messageErreur.value = ""
  pokemonTrouve.value = null

  if (trouve.value.trim() === "") {
    messageErreur.value = "Tape le nom d'un Pokémon."
    return
  }

  const resultat = pokemons.value.find((pokemon) => {
    return pokemon.name.toLowerCase() === trouve.value.toLowerCase().trim()
  })

  if (!resultat) {
    messageErreur.value = "Nom incorrect, impossible de trouver ce Pokémon."
    return
  }

  pokemonTrouve.value = resultat
}
//--------------------------------------------------------------------------------------

</script>

// ----------------------------------------------------------------------------
// style CSS
// -----------------------------------------------------------------------------

<style scoped lang="css">
.random-shine {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.random-shine::before {
  content: "";
  position: absolute;
  top: -40%;
  left: -60%;
  width: 60%;
  height: 180%;
  background: linear-gradient(120deg,
      transparent 0%,
      rgba(255, 255, 255, 0.05) 35%,
      rgba(255, 252, 252, 0.75) 50%,
      rgba(255, 255, 255, 0.05) 65%,
      transparent 100%);
  transform: translateX(-120%) skewX(-20deg);
  pointer-events: none;
  z-index: 20;
  animation: randomShineMove 11s ease-in-out infinite;
}

@keyframes randomShineMove {
  0% {
    transform: translateX(-120%) skewX(-20deg);
    opacity: 0.01;
  }

  10% {
    opacity: 0.05;
  }

  18% {
    opacity: 0.12;
  }

  32% {
    transform: translateX(320%) skewX(-20deg);
    opacity: 0.01;
  }

  100% {
    transform: translateX(320%) skewX(-20deg);
    opacity: 0;
  }
}






.pokemon-img {
  animation: pokemonFloat 2.3s ease-in-out infinite;
  transition: transform 0.3s ease, filter 0.3s ease;
}

.card:hover .pokemon-img {
  transform: scale(1.07) rotate(-4deg);
  filter: drop-shadow(0 0 10px rgba(255, 249, 166, 0.856));
}

@keyframes pokemonFloat {
  0% {
    transform: translateY(0);
  }

  30% {
    transform: translateX(-0.5px);
  }

  50% {
    transform: translateY(-0.7px);
  }

  70% {
    transform: translateX(0.5px);
  }

  85% {
    transform: translateY(0.5px);
  }

  100% {
    transform: translateY(0);
  }
}






.pokemon-img:hover {
  animation: pokemonBounce 0.45s ease;
}

@keyframes pokemonBounce {
  0% {
    transform: scale(1) translateY(0);
  }

  33% {
    transform: scale(1.08) translateY(-6px);
  }

  60% {
    transform: scale(0.96) translateY(3px);
  }

  100% {
    transform: scale(1.) translateY(0);
  }
}







.champagne-screen {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.bubble {
  position: absolute;
  left: 50%;
  bottom: 13%;
  width: 10px;
  height: 11px;
  border-radius: 9999px;
  background: rgba(255, 250, 226, 0.95);
  box-shadow: 0 0 8px rgba(255, 240, 170, 0.9);
  opacity: 0;
  animation: champagneJet 1.3s ease-out forwards;
}

.b1 {
  --x: -260px;
  --y: -520px;
  --s: 0.7;
  animation-delay: 0s;
}

.b2 {
  --x: -210px;
  --y: -600px;
  --s: 0.5;
  animation-delay: 0.04s;
}

.b3 {
  --x: -160px;
  --y: -480px;
  --s: 0.8;
  animation-delay: 0.08s;
}

.b4 {
  --x: -120px;
  --y: -640px;
  --s: 0.45;
  animation-delay: 0.12s;
}

.b5 {
  --x: -70px;
  --y: -540px;
  --s: 0.9;
  animation-delay: 0.16s;
}

.b6 {
  --x: -20px;
  --y: -700px;
  --s: 0.6;
  animation-delay: 0.2s;
}

.b7 {
  --x: 40px;
  --y: -580px;
  --s: 0.75;
  animation-delay: 0.24s;
}

.b8 {
  --x: 90px;
  --y: -680px;
  --s: 0.5;
  animation-delay: 0.28s;
}

.b9 {
  --x: 140px;
  --y: -510px;
  --s: 0.85;
  animation-delay: 0.32s;
}

.b10 {
  --x: 190px;
  --y: -620px;
  --s: 0.55;
  animation-delay: 0.36s;
}

.b11 {
  --x: 240px;
  --y: -530px;
  --s: 0.7;
  animation-delay: 0.4s;
}

.b12 {
  --x: 280px;
  --y: -460px;
  --s: 0.45;
  animation-delay: 0.44s;
}

.b13 {
  --x: -300px;
  --y: -430px;
  --s: 0.4;
  animation-delay: 0.1s;
}

.b14 {
  --x: 320px;
  --y: -420px;
  --s: 0.4;
  animation-delay: 0.18s;
}

.b15 {
  --x: 0px;
  --y: -760px;
  --s: 0.65;
  animation-delay: 0.05s;
}

@keyframes champagneJet {
  0% {
    transform: translate(0, 0) scale(0);
    opacity: 0;
  }

  10% {
    opacity: 1;
  }

  55% {
    transform: translate(calc(var(--x) * 0.75),
        calc(var(--y) * 0.75)) scale(var(--s));
    opacity: 1;
  }

  100% {
    transform: translate(var(--x), var(--y)) scale(0.1);
    opacity: 0;
  }
}
</style>