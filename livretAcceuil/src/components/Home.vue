<template>
  <div class="container">
    <div id="decoration-band"></div>
    <header>
      <h1>Livret D'Acceuil</h1>
    </header>
   <main>

    <div id="list-option-main">
      <div class="double-div-main">
        <router-link class="left-div-double-main" to="/Accueil">
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-hotel-service"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8.5 10a1.5 1.5 0 0 1 -1.5 -1.5a5.5 5.5 0 0 1 11 0v10.5a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2c0 -1.38 .71 -2.444 1.88 -3.175l4.424 -2.765c1.055 -.66 1.696 -1.316 1.696 -2.56a2.5 2.5 0 1 0 -5 0a1.5 1.5 0 0 1 -1.5 1.5" /></svg>
            <p>Acceuil</p></router-link>
        
        <router-link class="right-div-double-main" to="/Repas">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-tools-kitchen-2"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12m0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3" /></svg>
          <p>Les Repas</p>
        </router-link>
      </div>
      <div class="double-div-main">
        <router-link class="left-div-double-main" to="/Activites">
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-ping-pong"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12.718 20.713a7.64 7.64 0 0 1 -7.48 -12.755l.72 -.72a7.643 7.643 0 0 1 9.105 -1.283l2.387 -2.345a2.08 2.08 0 0 1 3.057 2.815l-.116 .126l-2.346 2.387a7.644 7.644 0 0 1 -1.052 8.864" /><path d="M11 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M9.3 5.3l9.4 9.4" /></svg>
          <p>Les Activites</p>
        </router-link>
        <router-link class="right-div-double-main">
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-footsteps"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 16.5a2.5 2.5 0 0 0 5 0a1.5 1.5 0 0 0 -1.5 -1.5h-2a1.5 1.5 0 0 0 -1.5 1.5" /><path d="M15 18.5a2.5 2.5 0 0 0 5 0a1.5 1.5 0 0 0 -1.5 -1.5h-2a1.5 1.5 0 0 0 -1.5 1.5" /><path d="M8.52 12h-4.04c-.348 0 -.678 -.179 -.823 -.496c-1.326 -2.904 -.774 -8.504 2.843 -8.504s4.17 5.6 2.843 8.504c-.145 .317 -.475 .496 -.824 .496" /><path d="M19.52 14h-4.04c-.348 0 -.678 -.179 -.823 -.496c-1.326 -2.904 -.774 -8.504 2.843 -8.504s4.17 5.6 2.843 8.504c-.145 .317 -.475 .496 -.824 .496" /></svg>
        <p>Les Randos</p>
        </router-link>
      </div>
      <div class="double-div-main">
        <router-link class="left-div-double-main" to="/Bar">
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-glass-cocktail"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 21h8" /><path d="M12 15v6" /><path d="M5 5a7 2 0 1 0 14 0a7 2 0 1 0 -14 0" /><path d="M5 5v.388c0 .432 .126 .853 .362 1.206l5 7.509c.633 .951 1.88 1.183 2.785 .517c.191 -.141 .358 -.316 .491 -.517l5 -7.509c.236 -.353 .362 -.774 .362 -1.206v-.388" /></svg>
          <p>Le Bar</p>
        </router-link>
        <router-link class="right-div-double-main" to="/EspacesAquadetente">
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pool"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1" /><path d="M2 16a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1" /><path d="M15 12v-7.5a1.5 1.5 0 0 1 3 0" /><path d="M9 12v-7.5a1.5 1.5 0 0 0 -3 0" /><path d="M15 5l-6 0" /><path d="M9 10l6 0" /></svg>
          <p>Les Piscines</p>
        </router-link>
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
          <a href="/Administrateur">Administrateur</a>
        </div>
      </div>
  


  <p class="footer-copyright">© 2026 Hameau des Champs. Tous droits réservés.</p>
    </footer>
  </div>
</template>

<script setup>

</script>

<style scoped>
.container{
  height: 100vh;
}
</style>


<style>


#decoration-band{
  background-color: rgba(128, 128, 128, 0.664);
  width: 300%;
  top: 20%;
  right: -50%;
  height:30vh;
  position: absolute;
  transform: rotate(45deg);
  transform-origin:bottom center; 
}



#list-option-main{
  
  border-radius: 40px;
  box-shadow: 0 0 20px #0e0d0d63;
  display: flex;
  width: 100%;
  flex-direction: column;
  margin:  20px;
  height: 95%;
  overflow: hidden;
  max-width: 800px;
}

.double-div-main{
  display: flex;
  flex: 1;
}

.double-div-main a{
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items:center;
  /* aspect-ratio: 1 / 1; */
  transition: 0.3s;
  padding: 7px;
}

.double-div-main a:hover{
  background-color: rgba(46, 46, 46, 0.767);
  transition: 0.3s;
  cursor: pointer;
}

.double-div-main a{
  font-size: 1.7em;
  text-align: center;
  color: white;
  font-weight: 700;
}

svg{
  width: 100px;
  color: rgb(221, 220, 220);
  stroke-width: 1.2;   /* au lieu de 2, essaie 1 ou 1.5 */

}




.container {
  width: 100%;
  margin: 0;
  background:linear-gradient(rgb(94, 91, 91),rgb(75, 74, 74));
  display: flex;
  opacity: 1;
  flex-direction:column ;
  box-sizing: border-box;
  overflow: hidden;
    position: relative;   /* <-- ajouté */

}


header,main,footer{
  display: flex;
  width: 100%;
  z-index: 2;
}



header{
flex: 1.5;
text-transform: uppercase;
justify-content: center;
align-items: center;
padding: 7px;

 

}

header h1{
  text-align: center;
  font-size: 2.5em;
  color: white;
  padding: 0;

}

main{
  margin-top: 50px;
  flex:10;
  justify-content: center;
  align-items: center;
}

footer{
  flex: 1;
  display: flex;
  font-size: 0.7em;
  width: 100%;
  justify-content: space-between;
  background-color: rgba(19, 16, 16, 0.425);
  color: white;
  gap: 10px;
  padding: 10px;
  flex-direction: column;
}

#list-footer{
  display: flex;
  gap:10px;
}

#list-footer div{
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

footer a{
  color: white;
  text-decoration: none;
}


html{
  margin: 0;
  padding: 0;
}

a{
  text-decoration: none;
}


</style>

