<template>
  <section>
    <h1>Exercice 1 Text Interpolation</h1>

    <p>Hello {{ Joueur.prenom }}</p>

    <h2>Bonjour {{ Joueur.prenom }}</h2>

    <p>Âge : {{ Joueur.age }} ans</p>

    <p>Connecté : {{ Joueur.connexion }}</p>

    <p>Numéro : {{ Num }}</p>

    <p>Il est en lecture de : {{ Joueur.li }}</p>

    <p>Nom : {{ Joueur.nom }}</p>

    <p>Sexe : {{ Joueur.sex }}</p>

    <p>Un autre livre : {{ Livres[3] }}</p>
  </section>
  <button class="btn btn-neutral">Neutral</button>
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-accent">Accent</button>
<button class="btn btn-info">Info</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-error">Error</button>
</template>

<script setup lang="js">
const Livres = [
  "Le hussard bleu",
  "Le Hussard sur le toit",
  "Voyage au bout de la nuit",
  "Les temps sauvages",
  "Le lion",
  "Illusions perdues",
  "Mémoires d'outre-tombe",
  "La chartreuse de Parme",
  "Le joueur"
]

const isOnline = true
const Num = 666

const Joueur = {
  prenom: "Thomas",
  nom: "Retore",
  sex: "masculin",
  age: 30,
  li: Livres[2],
  connexion: isOnline
}
</script>

<style scoped lang="css">
</style>