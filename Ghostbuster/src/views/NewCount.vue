<template>
        <h1 class="flex justify-center">TP: Réactivité</h1>
              <figure>
      <div class="hover-3d flex justify-center">
  <!-- content -->
        <figure href="#" class="hover-3d my-12 mx-2 cursor-pointer">
            <div class="card card-border bg-success w-96" alt="3D card">
        <div class="card-body">
            <h1 class="card-title flex justify-center">{{ x }}</h1>
        </div>
        </div>
        </figure>
        <!-- 8 empty divs needed for the 3D effect -->
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        </div>
    </figure>
 <div class="min-h-screen flex justify-center items-center">

    <div class="card bg-base-100 w-96 shadow-sm">

    <div class="card-body items-center text-center">
      <h2 class="card-title">Count</h2>
      <p>
        A card component has a figure, a body part, and inside body there are
        title and actions parts
      </p>
      <div class="card-actions justify-center items-center">
        <button @click="up1(1)" class="btn btn-primary">Ajoute 1</button>
        <h5>Le nombre {{ x }}</h5>
        <button @click="up5(5)" class="btn btn-secondary">Ajoute 5</button>
      </div>
      <input
        type="text"
        v-model="inputValue"
        class="input"
        placeholder="Trouve le nombre mystère"
      />
      <button @click="afficherAlerte" class="btn btn-error text-white">
        place
      </button>
    </div>
  </div>
 </div>
</template>

<script setup lang="js">
import { ref } from "vue"
const x = ref(9415)
//const x = y
function up1 (nombre) {
  x.value = x.value + nombre
}
function up5 (nombre) {
  x.value=x.value + nombre
}

const inputValue = ref('');
function afficherAlerte() {
  if (inputValue.value === "") {
    alert("Tu n'as rien mis !")
  } else if (Number(inputValue.value) !== x.value) {
    alert("Non c'est pas ça JEUNE !")
  } else {
    alert("OUIIII! T'es un génie toi dis ?!")
  }
}
</script>