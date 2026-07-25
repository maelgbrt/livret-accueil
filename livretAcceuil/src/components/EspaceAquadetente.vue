<template>
  <div class="container">
    <header>
        <h1>Espace Aquadetente</h1>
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
    </header>
    <main>
        <div id="reglementation">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-barrier-block"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 8a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v7a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -7" /><path d="M7 16v4" /><path d="M7.5 16l9 -9" /><path d="M13.5 16l6.5 -6.5" /><path d="M4 13.5l6.5 -6.5" /><path d="M17 16v4" /><path d="M5 20h4" /><path d="M15 20h4" /><path d="M17 7v-2" /><path d="M7 7v-2" /></svg>
                <p>La Réglementation</p>
            </h2>
            <p>
                La douche est obligatoire avant l'entrée dans l'espace aquadétente  Il est accessible de <b>{{ heures.piscineExterieur.debut }}</b> à <b>{{ heures.piscineInterieur.fin }}</b> tous les jours. En aucun cas, un enfant ne doit pénétrer ou être présent dans l'espace aquadétente  sans la présence d'un adulte
            </p>
            <p>Pour des questions de sécurité ou pour manquement au bon fonctionnement de l'espace aquadétente, le Hameau des Champs se réserve le droit de le rendre inaccessible.</p>
        </div>
        <div class="piscine bassin1">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pool"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1" /><path d="M2 16a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1" /><path d="M15 12v-7.5a1.5 1.5 0 0 1 3 0" /><path d="M9 12v-7.5a1.5 1.5 0 0 0 -3 0" /><path d="M15 5l-6 0" /><path d="M9 10l6 0" /></svg>
                <p>La Pataugeoire</p>
                <p v-if="heures.pataugeoire.etat == 'ouvert'" class="open">Open</p>
                <p v-else class="close">Close</p>
            </h2>
            <p>La pataugeoire du Hameau des Champs est strictement réservée aux vacanciers du Hameau des Champs. Elle est utilisable de <b>{{ heures.pataugeoire.debut }}</b> à <b>{{ heures.pataugeoire.fin }}</b> pour le respect des vacanciers dont la chambre est proche de cet espace. L'accès et l'utilisation de la pataugeoire par les jeunes enfants sont placés sous la surveillance constante et l'entière responsabilité des parents ou accompagnants.</p>
        </div>
        <div class="piscine bassin2">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-waterpolo"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 8l3 4l5 1l7 -1" /><path d="M3 18.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25" /><path d="M12 16l1 -3" /><path d="M11.007 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M5.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" /></svg>
                <p>La piscine Extérieur</p>
                <p v-if="heures.piscineExterieur.etat == 'ouvert'" class="open">Open</p>
                <p v-else class="close">Close</p>
            </h2>
            <p>La piscine extérieure du Hameau des Champs est strictement réservée aux vacanciers du Hameau des Champs. Elle utilisable de <b>{{ heures.piscineExterieur.debut }}</b> à <b>{{ heures.piscineExterieur.fin }}</b> pour le respect des vacanciers dont la chambre est proche de cet espace. L'accès et l'utilisation de la piscine par des mineurs sont placés sous l'entière responsabilité des parents ou accompagnants.</p>
        </div>
        <div class="piscine bassin3">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-swimming"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M15 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /><path d="M6 11l4 -2l3.5 3l-1.5 2" /><path d="M3 16.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25" /></svg>
                <p>La Piscine Intérieure</p>
                <p v-if="heures.piscineInterieur.etat == 'ouvert'" class="open">Open</p>
                <p v-else class="close">Close</p>
            </h2>
            <p>L'espace aquadétente comprend un bassin intérieur de 9m x 3m. C'est une chance de pouvoir profiter d'un tel équipement, alors soyez sérieux quant à sa bonne utilisation. Il est mis à votre disposition dans le cadre strict du respect du règlement intérieur de cet espace.</p>
            <p>Uniquement sur réservation auprès de l'accueil </p>
        </div>
        <div class="piscine bassin4">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-temperature-plus"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 13.5a4 4 0 1 0 4 0v-8.5a2 2 0 0 0 -4 0v8.5" /><path d="M8 9l4 0" /><path d="M16 9l6 0" /><path d="M19 6l0 6" /></svg>
                <p>Le Sauna</p>
                <p v-if="heures.sauna.etat == 'ouvert'" class="open">Open</p>
                <p v-else class="close">Close</p>
            </h2>
            <p>Le sauna du Hameau des Champs est strictement réservé aux vacanciers du Hameau des Champs. Il est utilisable de <b>{{ heures.sauna.debut }}</b> à <b>{{ heures.sauna.fin }}</b> pour le respect des vacanciers dont la chambre est proche de cet espace. L'accès et l'utilisation du sauna par des mineurs sont placés sous l'entière responsabilité des parents ou accompagnants.</p>
        </div>
        <div class="piscine bassin4">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chart-bubble"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M14 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M10 7.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0" /></svg>
                <p>Le Jaccuzzi</p>
                <p v-if="heures.jaccuzzi.etat == 'ouvert'" class="open">Open</p>
                <p v-else class="close">Close</p>
            </h2>
            <p>Le jacuzzi du Hameau des Champs est strictement réservé aux vacanciers du Hameau des Champs. Il est utilisable de <b>{{ heures.jaccuzzi.debut }}</b> à <b>{{ heures.jaccuzzi.fin }}</b> pour le respect des vacanciers dont la chambre est proche de cet espace. L'accès et l'utilisation du jacuzzi par des mineurs sont placés sous l'entière responsabilité des parents ou accompagnants.</p>
        </div>
    </main>
    <footer></footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const heures = ref({
    piscineExterieur: { debut: "9h00", fin: "22h00", etat: "ferme" ,FermetureSanitaire : false },
    piscineInterieur: { debut: "9h00", fin: "22h00", etat: "ferme" ,FermetureSanitaire : false },
    pataugeoire: { debut: "9h00", fin: "22h00", etat: "ferme",FermetureSanitaire : false },
    sauna: { debut: "9h00", fin: "22h00", etat: "ferme",FermetureSanitaire : false },
    jaccuzzi: { debut: "9h00", fin: "22h00", etat: "ferme",FermetureSanitaire : false },
});

const heureTempsReel = ref('');
let minuteur;

const mettreAJourHeure = () => {
  const maintenant = new Date();
  
  // 1. Mise à jour de l'affichage de l'heure
  heureTempsReel.value = maintenant.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  // 2. Vérification de l'état (Ouvert ou Fermé) pour chaque bassin
  const heureActuelle = maintenant.getHours(); // Récupère juste l'heure (ex: 20 pour 20h30)

  // On boucle sur toutes les piscines pour les mettre à jour d'un coup
  for (const bassin in heures.value) {
    // parseInt("9h00") va extraire uniquement le chiffre 9
    const heureDebut = parseInt(heures.value[bassin].debut); 
    const heureFin = parseInt(heures.value[bassin].fin);

    // Si on est entre 9h et 21h59
    if (heureActuelle >= heureDebut && heureActuelle < heureFin && !heures.value[bassin].FermetureSanitaire)  {
        heures.value[bassin].etat = 'ouvert';
    } else {
        heures.value[bassin].etat = 'ferme';
    }
  }
};

onMounted(() => {
  mettreAJourHeure(); // Met à jour l'heure ET l'état ouvert/fermé tout de suite
  minuteur = setInterval(mettreAJourHeure, 1000); // Re-vérifie chaque seconde
});

onUnmounted(() => {
  clearInterval(minuteur);
});
</script>

<style scoped>
main{
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    text-align: justify;
}


.open,.close{
    padding: 7px 10px;
    border-radius: 10px;
}
.open{
    background-color: green;
}
.close{
    background-color: red;
}

h2{
    display: flex;
    justify-content: space-around;
    margin: 7px 0px; 
    text-align: left;
    /* text-decoration: underline; */
}





</style>
