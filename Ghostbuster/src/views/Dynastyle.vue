<template>
  <!-- Titre -->
  <span class="text-rotate text-7xl leading-[2] bg-indigo-200 hover:bg-blue-200 border border-slate-500/20 flex justify-center">
    <span class="justify-items-center">
      <span class="hover:text-primary cursor-pointer">D Y N A</span>
      <span class="hover:text-primary cursor-pointer">S T Y L E</span>
      <span class="hover:text-secondary cursor-pointer">dyna</span>
      <span class="hover:text-secondary cursor-pointer">style</span>
      <span class="hover:text-success cursor-pointer">D y n a</span>
      <span class="hover:text-success cursor-pointer">S t y l e</span>
    </span>
  </span>

  <!-- Background image -->
  <div
    class="hero min-h-screen"
    style="background-image: url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp);"
  >
    <div class="hero-overlay"></div>

    <div class="hero-content flex justify-center">
      <div
        name="cardB"
        class="my-12 mx-2 cursor-pointer perspective-[1000px]"
        @mousemove="moveCard"
        @mouseleave="resetCard"
      >
        <div
          class="card card-dash w-180 bg-base-100/65 border border-slate-700/35 shadow-2xl shadow-blue-800/20 transition-transform duration-200 relative overflow-hidden random-shine"
          :style="cardStyle"
        >
          <div class="card-body max-w-md mx-auto items-center text-center relative z-10">
            <h1 class="mb-5 text-5xl font-bold hover:text-orange-950/95">
              Hello there
            </h1>

            <p class="mb-5 hover:text-amber-50">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>

            <fieldset class="fieldset w-full items-center">
              <label class="label justify-center">
                Be polite to begin
              </label>

              <input
                v-model="nomFilm"
                class="input w-full text-center hover:bg-purple-50/98"
                placeholder="Ajoute un film"
                @keyup.enter="ajouterFilm"
              />

              <label class="label justify-center">
                Where are you living
              </label>

              <input
                v-model="location"
                class="input w-full text-center hover:bg-purple-50/98"
                placeholder="World"
                @keyup.esc="viderLocation"
              />

              <div class="mt-4 w-full">
                <h3 v-if="listFilm.length" class="text-xl font-bold mb-2">
                  Vos films :
                </h3>

                <ul v-if="listFilm.length" class="space-y-1">
                  <li
                    v-for="(film, index) in listFilm"
                    :key="index"
                    class="bg-base-200/70 rounded-lg px-3 py-1"
                  >
                    {{ film }}
                  </li>
                </ul>

                <p v-else class="text-lg text-base-content opacity-75">
                  Pas encore de films dans votre liste ? Veuillez en ajouter un.
                </p>
              </div>

              <button
                class="btn btn-error text-white mx-auto"
                @click="afficherAlerte"
              >
                Afficher une alerte
              </button>
            </fieldset>

            <button
              class="btn btn-primary mx-auto"
              @click="ajouterFilm"
            >
              Ajouter le film
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="js">
import { ref } from 'vue'

// ---------------------------
// Ajout films
// ---------------------------

const nomFilm = ref('')
const listFilm = ref([])
const location = ref('')

function ajouterFilm() {
  if (nomFilm.value.trim() === '') return

  listFilm.value.push(nomFilm.value.trim())
  nomFilm.value = ''
}

function viderLocation() {
  location.value = ''
}

function afficherAlerte() {
  alert('Alerte affichée !')
}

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
</script>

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
  background: linear-gradient(
    120deg,
    transparent 0%,
    rgba(255, 255, 255, 0.05) 35%,
    rgba(255, 252, 252, 0.75) 50%,
    rgba(255, 255, 255, 0.05) 65%,
    transparent 100%
  );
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
</style>