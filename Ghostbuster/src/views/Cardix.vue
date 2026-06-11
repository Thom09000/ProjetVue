<template>
  <main class="bg-neutral-content grid grid-cols-2-span-2 gap-2 justify-evenly">
    <div
    name="cardA"
    class="hover-3d my-12 mx-2 cursor-pointer"
    @click="selectionCard(1)"
>
        <div class="card card-dash w-96" :class="selectCard1 ? 'bg-base-100' : 'bg-success'">
            <div class="card-body">
                <h2 class="card-title flex justify-center">Card A</h2>
                <p class="flex justify-center">Napoléon Bonaparte</p>
                <div class="card-actions flex justify-end">
                    <button class="btn btn-primary flex justify-center">Buy Now</button>
                </div>
            </div>
        </div>

        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>
    </div>

    <div
        name="cardB"
        class="hover-3d my-12 mx-2 cursor-pointer"
        @click="selectionCard(2)">
        <div class="card card-dash w-96":class="selectCard2 ? 'bg-base-100' : 'bg-error'">
            <div class="card-body">
                <h2 class="card-title flex justify-center">Card B</h2>
                <p class="flex justify-center">Charles De Gaulle</p>
                <div class="card-actions flex justify-end">
                    <button class="btn btn-secondary flex justify-center">Buy Now</button>
                </div>
            </div>
        </div>
        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>
    </div>

    <div
        name="cardC"
        class="hover-3d my-12 mx-2 cursor-pointer"
        @click="selectionCard(3)">
        <div class="card card-dash w-96":class="selectCard3 ? 'bg-base-100' : 'bg-info'">
            <div class="card-body">
                <h2 class="card-title flex justify-center">Card B</h2>
                <p class="flex justify-center">Charles De Gaulle</p>
                <div class="card-actions flex justify-end">
                    <button class="btn btn-primary flex justify-center">Buy Now</button>
                </div>
            </div>
        </div>
        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>
    </div>

        <div
        name="cardD"
        class="hover-3d my-12 mx-2 cursor-pointer"
        @click="selectionCard(4)">
        <div class="card card-dash w-96":class="selectCard4 ? 'bg-base-100' : 'bg-warning-content'">
            <div class="card-body">
                <h2 class="card-title flex justify-center">Card B</h2>
                <p class="flex justify-center">Charles De Gaulle</p>
                <div class="card-actions flex justify-end">
                    <button class="btn btn-secondary flex justify-center">Buy Now</button>
                </div>
            </div>
        </div>
        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>
    </div>

</main>
  <div class="bg-neutral-content h-100"></div>
</template>


<script setup>
import { ref } from 'vue'
const selectCard1 = ref(false)
const selectCard2 = ref(false)
const selectCard3 = ref(false);
const selectCard4 = ref(false);

function selectionCard(uneCard) {
  if (uneCard === 1) {
    selectCard1.value = !selectCard1.value
  }
  if (uneCard === 2) {
    selectCard2.value = !selectCard2.value
  }
    if (uneCard === 3) {
    selectCard3.value = !selectCard3.value;
  }
  if (uneCard === 4) {
    selectCard4.value = !selectCard4.value;
  }
}

</script>

<style scoped lang="css">
/* Les styles sont gérés par DaisyUI et Tailwind, pas de CSS supplémentaire n'est nécessaire ici. */
.class1 {
  background-color: mediumslateblue;
  font-style: italic;
}

.class2 {
  background-color: chartreuse;
  font-size: large;
}
</style>