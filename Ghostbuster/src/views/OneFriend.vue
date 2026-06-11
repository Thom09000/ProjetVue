<template>
  <div
    class="card card-dash my-5 w-96 bg-base-100/65 border border-slate-700/35 shadow-2xl hover:bg-yellow-50/60 shadow-blue-800/20 transition-transform duration-200 relative overflow-hidden random-shine"
    :style="cardStyle"
    @mousemove="moveCard"
    @mouseleave="resetCard"
  >
    <div class="card-body max-w-md mx-auto items-center text-center justify-evenly relative z-10 ">
      <h2 class="text-xl font-bold">{{ ami.name }}</h2>

      <p>{{ ami.phone }}</p>
      <p>{{ ami.email }}</p>
      <p v-if="ami.premium">
        Ami premium ⭐
      </p>
      <p v-else>
        Ami normal
      </p>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"

defineProps({
  ami: Object
})

const cardStyle = ref({
  transform: "rotateX(0deg) rotateY(0deg)"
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
    transform: "rotateX(0deg) rotateY(0deg)"
  }
}
</script>