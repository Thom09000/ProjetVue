<template>
 <div class="min-h-screen flex justify-center items-center">
    <div class="card bg-base-100 w-96 shadow-sm">
      <figure>
      <img
        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
        alt="Shoes"
      />
    </figure>
    <div class="card-body items-center text-center">
      <h2 class="card-title">Count</h2>
      <p>
        A card component has a figure, a body part, and inside body there are
        title and actions parts
      </p>
      <div class="card-actions justify-center items-center">
        <button @click="down(33)" class="btn btn-primary">-</button>
        <h5>{{ x }}</h5>
        <button @click="up(54)" class="btn btn-secondary">+</button>
      </div>
      <input
        type="text"
        v-model="inputValue"
        class="input"
        placeholder="Hello"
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

const x = ref(0)
function down (nombre) {
  x.value = x.value - nombre
}
function up (nombre) {
  x.value=x.value + nombre
}

const Input = ref('');

function userName (event) {
  console.log(event);
  Input.value = event.target.value;
}
    function afficherAlerte() {
        alert('Alerte !');
};
</script>