<template>
    <div class="hero bg-base-200 min-h-screen">
        <div class="hero-content flex-col lg:flex-row-reverse">
            <div class="text-center lg:text-left">
            <h1 class="text-5xl font-bold">Login now!</h1>
            <p class="py-6">
                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            </div>
        <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div class="card-body">
                <fieldset class="fieldset">
                <label class="label">Be polite to begin</label>
                <input @keyup="afficherPolitesse($event)" class="input" placeholder="Hello" />
                <label class="label">Where are you living</label>
                <input v-on:keyup.esc="afficherLocation($event)" class="input" placeholder="World" />
                <div>
                    <a class="text">"afficherPolitesse($event)"</a>
                </div>
                <button @click="afficherAlerte" class="btn btn-error text-white">
                    Afficher une alerte
                </button>
                </fieldset>
            </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="js">
    import { ref } from 'vue';

    const leInput = ref('');
    const leInputConfirm = ref('');

    function afficherPolitesse(event) {
        console.log(event);
        leInput.value = event.target.value;
    };

    function afficherLocation(event) {
        leInputConfirm.value = event.target.value;
    };

    // NOTE: L'utilisation de `alert()` n'est pas recommandée dans un environnement de production.
    // Il est préférable d'utiliser des modaux ou des notifications personnalisées.
    function afficherAlerte() {
        alert('Alerte !');
};
</script>