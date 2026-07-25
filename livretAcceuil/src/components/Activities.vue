<template>
  <div class="container">
    <header>
        <router-link to="../" class="back">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"
          class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-left">
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M5 12l14 0" />
          <path d="M5 12l4 4" />
          <path d="M5 12l4 -4" />
        </svg>
      </router-link>
        <h1>Les Activites</h1>
        <p>Niveau 1 - Niveau 0</p>
    </header>
    <main>
        <div id="babyfoot">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-play-football"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 17l5 1l.75 -1.5" /><path d="M14 21v-4l-4 -3l1 -6" /><path d="M6 12v-3l5 -1l3 3l3 1" /><path d="M18.007 19.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" /><path d="M10.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /></svg>
                <p>La salle de Babyfoot</p>
            </h2>
            <p>
                Pour le plaisir de tous, une salle équipée de deux baby-foot est à votre disposition ainsi qu'un jeu de fléchettes. Afin que chacun puisse en profiter merci de veiller à ce que la balle et les fléchettes restent dans les jeux après leur utilisation. 
            </p>
        </div>
        <div id="ping-pong-main">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-ping-pong"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12.718 20.713a7.64 7.64 0 0 1 -7.48 -12.755l.72 -.72a7.643 7.643 0 0 1 9.105 -1.283l2.387 -2.345a2.08 2.08 0 0 1 3.057 2.815l-.116 .126l-2.346 2.387a7.644 7.644 0 0 1 -1.052 8.864" /><path d="M11 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M9.3 5.3l9.4 9.4" /></svg>
                <p>Ping Pong & Jeux en Bois</p>
            </h2>
            <p>Une table de ping-pong et des jeux en bois sont installés dans la salle de spectacle, des raquettes et balles sont disponibles dans la table de ping-pon</p>
        </div>
        <div id="wifi-main">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-wifi"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 18l.01 0" /><path d="M9.172 15.172a4 4 0 0 1 5.656 0" /><path d="M6.343 12.343a8 8 0 0 1 11.314 0" /><path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" /></svg>
                <p>Wifi</p>
            </h2>
            <p>Un accès WIFI est disponible dans la zone autour de l'accueil et au bar... le code d'accès est <b>{{codeWifi}}</b> et est affiché sur le panneau d’information à l’accueil.</p>

        </div>
        <div id="yoga-main">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icon-tabler-yoga">
                 <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                 <path d="M12 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                 <path d="M4 20h4l1.5 -3" />
                 <path d="M17 20l-1 -5h-5l1 -7" />
                 <path d="M4 10l4 -1l4 -1l4 1.5l4 1.5" />
                </svg>
                <p>Yoga, Stretching & Pilate</p>
            </h2>
            <p>
                Pour bien terminer la journée, dispensés par une professeure diplômée de yoga de fitness, des séances de yoga, Pilates ou stretching seront mis en place au Hameau des Champs le soir <b>{{heures.yoga.debut}}</b> à <b>{{ heures.yoga.fin }}</b> (planning des séances à l'accueil).
            </p>
            <p>
                Uniquement sur réservation sur le planning affiché à l’accueil la veille avant <b>{{ heures.yoga.reservation }}</b>.
            </p>
        </div>
    </main>
    <footer>
      <div id="list-footer">
        <div class="footer-contact">
          <p>Contact : contact@lehameaudeschamps.fr</p>
          <p>Tél : 01 23 45 67 89</p>
        </div>

        <div class="footer-links">
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/confidentialite">Confidentialité</a>
        </div>
      </div>
  


  <p class="footer-copyright">© 2026 Hameau des Champs. Tous droits réservés.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const codeWifi = ref('Hameau73270');


const heures = ref({
    yoga : {
        debut : '18h00',
        fin : '18h45',
        reservation : '19h00'
    }
})

</script>

<style scoped>

.container{
    height: 100vh;
}


main{
        color: white;
        flex-direction: column;
        padding: 20px;
        text-align: justify;
        gap: 20px;
    }
</style>