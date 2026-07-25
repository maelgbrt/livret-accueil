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
        <h1>Restaurant</h1>
        <p>Niveau 0</p>

    </header>
    <main>
        <div class="horaire-restaurant-main">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round"
                class="icon icon-tabler icons-tabler-outline icon-tabler-clock-hour-3">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                <path d="M12 12h3.5" />
                <path d="M12 7v5" /></svg>
                <p>Les Horaires</p>
            </h2>
            <table class="horaire-restaurant-tab-main">
                    <tr>
                        <td>
                            <p>Petit Déjeuner</p>
                        </td>
                        <td>
                            <p>
                                <b>{{heures.ptitdej.debut}}</b>
                                à
                                <b>{{heures.ptitdej.fin}}</b>
                            </p>
                        </td>
                        
                    </tr>
                   <tr>
                    <td>
                        <p>Déjeuner</p>
                    </td>
                    <td>
                        <p>
                            <b>{{ heures.dejeuner.debut }}</b>
                            à
                            <b>{{ heures.dejeuner.fin }}</b>
                        </p>
                    </td>
                   </tr>
                   <tr>
                    <td>
                        <p>
                            Diner
                        </p>
                    </td>
                    <td>
                        <p>
                            <b>{{ heures.diner.debut }}</b>
                            à
                            <b>{{ heures.diner.fin }}</b>
                        </p>
                    </td>
                   </tr>
            </table>
        </div>
        <div id="passe-plat">
            <h3>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-wash-press"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3.486 7.965c.168 .02 .34 .033 .514 .035c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.17 0 .339 -.014 .503 -.034" /><path d="M3 5l1.721 10.329a2 2 0 0 0 1.973 1.671h10.612a2 2 0 0 0 1.973 -1.671l1.721 -10.329" /><path d="M5 20h14" /></svg>
                <p>
                    Passe-Plat
                </p>
            </h3>
            <p>Tous les repas sont servis sous forme de buffet...afin faciliter le travail du personnel de service, nous vous demandons de bien vouloir débarrasser vos tables et de ramener le tout au passe-plat. Les boissons ne sont pas comprises dans les repas. Par contre, vous avez la possibilité d'acheter des bouteilles de vins, d'eau minérale, ou des boissons sans alcool auprès du personnel de service (et de les conserver d'un repas à l'autre).</p>
        </div>
        <div id="panier-repas">
            <h3>
                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-bread"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 4a3 3 0 0 1 2 5.235v8.765a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8.764a3 3 0 0 1 1.824 -5.231h12.176v-.005" /></svg>
                <p>
                Panier Repas
                </p>
            </h3>
            <p>Si vous souhaitez un panier repas, vous avez la possibilité de les réserver la veille avant {{heures.picnic}}</p>
            <p><b>Les Paniers repas : </b>dans un souci de réduction des déchets le Hameau des Champs ne fournit pas de bouteille d'eau ni de boite en plastique jetable avec les paniers repas. Par contre, nous vous prêtons des gourdes et des boites à lunch avec ses couverts. Une unique distribution aura lieu le lundi matin, dans la salle à manger. (8€/gourde et 8€/boite à lunch vous seront facturés en cas de non restitution à la fin du séjour)</p>
            <p>Le jour de votre départ, un panier repas vous est proposé.</p>
            <div class="alert">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 9v4" /><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" /><path d="M12 16h.01" /></svg>
                <u>Il est nécessaire de respecter les heures définies pour les repas pour le bon fonctionnement interne de la structure</u>
            </div>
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
const heures = ref({
    ptitdej: {
        debut: '7h30',
        fin : '9h45'
    },
    dejeuner : {
        debut : '12h00',
        fin : '13h15'
    },
    diner : {
        debut : '19h00',
        fin : '20h15'
    },
    picnic : '19h00'
})

</script>

<style scoped>
.container{
    flex-direction: column;
}

main{
    flex-direction: column;
    font-weight: 400;
    color: white;
    text-align: justify;
    padding: 20px;
    gap: 30px;
    margin-top: 10vh;
    overflow: scroll;
}

.horaire-restaurant-main{
    width: 100%;
}

.horaire-restaurant-tab-main{
    width: 100%;
}

td{
    padding: 7px;
}
tr td:nth-child(2){
    text-align: end;
}

#panier-repas{
    width: 100%;
}

.alert svg{
    width: 80px;
}

.alert{
    display: flex;
    gap: 20px;
    align-items: center;
    margin-top: 20px;
}


</style>

