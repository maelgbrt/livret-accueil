<template>
  <div class="container accueil">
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
      <h1>Accueil</h1>
      <p>Niveau 0</p>
    </header>
    <main>
      <div id="horaires-main">
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"
            class="icon icon-tabler icons-tabler-outline icon-tabler-clock-hour-3">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M12 12h3.5" />
            <path d="M12 7v5" />
          </svg>
          Les Horaires
        </h2>
        <div id="block-horaires">
          <p id="date"><b>Samedi</b> ou <b>Dimanche</b></p>
          <div id="horaires">
            <p><b>16h00</b> à <b>18h30</b></p>
            <p><b>7h30</b> à <b>10h00</b></p>
          </div>
        </div>
        <p>En cas de retard, merci de vous signalez au 04.79.10.39.60</p>
        <p>En cas de départ anticipé, merci de vous signalez auprès du gestionnaire</p>
      </div>
      <div id="digicode">
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"
            class="icon icon-tabler icons-tabler-outline icon-tabler-door-hanger">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path
              d="M12 3a7 7 0 0 0 -5.48 2.64a1 1 0 0 0 .31 1.49l1.76 1a1 1 0 0 0 1.22 -.13a3 3 0 0 1 2.82 -.88a3.09 3.09 0 0 1 2.37 3.01v.87l-9.2 1.84a1 1 0 0 0 -.8 1v6.16a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-9.72a7.18 7.18 0 0 0 -7 -7.28" />
            <path d="M12 17v.01" />
          </svg>
          Le Digicode
        </h2>
        <p>Les portes du Hameau des Champs sont condamnées par un digicode Le code d’ouverture des portes est le :
          <b>{{ digicode }}</b></p>
        <p>Une réunion d’information se tiendra dans la salle de spectacle (ou sur la terrasse, si le temps le permet)
          le jour de votre arrivée à {{ heure_reunion }}, elle sera suivie, pour ceux qui ont suivi d’un apéritif de
          bienvenue</p>
      </div>
      <div id="se-deplacer">
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"
            class="icon icon-tabler icons-tabler-outline icon-tabler-compass">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M8 16l2 -6l6 -2l-2 6l-6 2" />
            <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M12 3l0 2" />
            <path d="M12 19l0 2" />
            <path d="M3 12l2 0" />
            <path d="M19 12l2 0" />
          </svg>
          Comment Venir
        </h2>
        <div id="avion">
          <h3>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-building-airport">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path
                d="M3.59 7h8.82a1 1 0 0 1 .902 1.433l-1.44 3a1 1 0 0 1 -.901 .567h-5.942a1 1 0 0 1 -.901 -.567l-1.44 -3a1 1 0 0 1 .901 -1.433" />
              <path d="M6 7l-.78 -2.342a.5 .5 0 0 1 .473 -.658h4.612a.5 .5 0 0 1 .475 .658l-.78 2.342" />
              <path d="M8 2v2" />
              <path d="M6 12v9h4v-9" />
              <path d="M3 21h18" />
              <path d="M22 5h-6l-1 -1" />
              <path d="M18 3l2 2l-2 2" />
              <path d="M10 17h7a2 2 0 0 1 2 2v2" />
            </svg>
            <p>Avion</p>
          </h3>
          <p>Aéroport d'Annecy (80km)</p>
          <p>Aéroport de Chambéry (90km)</p>
          <p>Aéroport de Lyon St Exupéry (160km)</p>
          <p>Aéroport de Grenoble (160km)</p>
        </div>
        <div id="voiture">
          <h3>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-car">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
              <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
              <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
            </svg>
            <p>Voiture</p>
          </h3>
          <p>Depuis Annecy, prendre la D1508 jusqu'à Albertville</p>
          <p>Depuis Lyon, prendre la A43 sortie Albertville puis suivre Beaufortain.</p>
          <p>A Beaufort, prendre direction Arêches (5km)...quelques lacets plus loin</p>
          <p> A Arêches, prendre direction les Carroz et ensuite suivre les Carroz Dessus</p>
          <p>Dans le premier lacet prendre tout droit et vous voilà arrivé.</p>
          <div id="list-icons-gps">
            <a href="">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-map-pin">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
              <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />
            </svg>
          </a>
          <a href="">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-brand-waze">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path
                d="M6.66 17.52a7 7 0 0 1 -3.66 -4.52c2 0 3 -1 3 -2.51c0 -3.92 2.25 -7.49 7.38 -7.49c4.62 0 7.62 3.51 7.62 8a8.08 8.08 0 0 1 -3.39 6.62" />
              <path d="M10 18.69a17.29 17.29 0 0 0 3.33 .3h.54" />
              <path d="M14 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
              <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
              <path d="M16 9h.01" />
              <path d="M11 9h.01" />
            </svg>
          </a>
          </div>
        </div>
        <div id="train">
          <h3>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-track">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 15l11 -11m5 5l-11 11m-4 -8l7 7m-3.5 -10.5l7 7m-3.5 -10.5l7 7" />
            </svg>
            <p>Train</p>
          </h3>
          <p>Gare SNCF d'albertville (25km) puis en autocar (<a>Autocars Blanc</a>)</p>
          <p>Pour ceux qui viennent en transport en commun (autocars « Blanc » (ligne alti21) depuis la gare SNCF
            d’Albertville), nous pouvons venir vous chercher sur la place d'Arêches en nous contactant au préalable au
            04.79.10.39.60.</p>
        </div>
      </div>

      <div id="cles-main">
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"
            class="icon icon-tabler icons-tabler-outline icon-tabler-key">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path
              d="M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0" />
            <path d="M15 9h.01" />
          </svg>
          Les clées
        </h2>
        <p>Nous vous avons remis deux clés à votre arrivée, et pour évitez d'aller les chercher au millieu des alpages,
          il y a à l'accueil un tableau sur lequel vous pouvez les laisser en toute sécurité.</p>
        <p>Il dispose dans le hall d'accueil d'un panneau sur les différentes informations sur le Hameau des Champs
          (horaires, code wifi, fiche de réservation pour <a href="../Activités">les diverses activités</a> )</p>
      </div>

      <div id="ascenseur-main">
      </div>
      <div id="internet-main"></div>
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

const heure_reunion = ref('18h45');
const digicode = ref('1407');



</script>

<style scoped>
main {
  flex-direction: column;
  color: white;
  justify-content: center;
  display: flex;
  gap: 40px;
  text-align: justify;
}

header {
  position: relative;
  /* nécessaire pour que .back se positionne par rapport au header */
  display: flex;
  flex-direction: column;
  color: white;
}

.back {
  position: absolute;
  top: 50%;
  left: 15px;
  transform: translateY(-50%);
  /* centre verticalement */
}

.back svg {
  width: 40px;
  /* 80px risque d'être énorme pour une flèche retour */
  stroke-width: 2;
  color: white;
  transition: 0.3s
}

.back svg:hover {
  transform: translateX(-10px);
  transition: 0.3s
}

main div {
  width: 80%;
}

#horaires-main {
  text-align: justify;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10vh;
}

#block-horaires {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

#horaires {
  flex: 1;
  text-align: end;
  display: flex;
  flex-direction: column;
}

#date {
  flex: 1;
  display: flex;
  flex-direction: column;
}

#cles-main a {
  color: white;
  font-weight: 800;
  transition: 0.3s;
}

#cles-main a:hover {
  text-decoration: underline;
  transition: 0.3s;
}


.container {
  overflow: scroll;
}


h2,
h3 {
  display: flex;
  align-items: center;
  gap: 10px;
}

h2 svg {
  width: 40px;
  color: white;
}

h3 svg {
  width: 30px;
  color: white;
}

#se-deplacer div{
  width: 100%;
}

#se-deplacer{
  display: flex;
  flex-direction: column;
  gap: 20px;
}

#voiture a{
  color: white;
  display: flex;

}

#list-icons-gps{
  display: flex;
  width: 20%;
}

#list-icons-gps svg{
  width: 40px;
  margin-top: 10px;
  display: flex;
  justify-content: center;
  align-items:center ;
}
</style>