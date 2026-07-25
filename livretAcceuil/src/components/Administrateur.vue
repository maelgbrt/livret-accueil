<template>
  <div class="container">
    <header>
      <h1>ADMINISTRATEUR</h1>
    </header>
    <main>

      <div id="code-main">
        <div id="section-code-main">
          <h2>CODE ADMINISTRATEUR</h2>
          <input type="text">
          <router-link id="retour" to="../">Retour</router-link>
        </div>
      </div>
    </main>
    <footer></footer>    
  </div>
</template>

<script setup>

</script>

<style scoped>


#code-main{
  z-index: 4;
  background-color: rgba(0, 0, 0, 0.678);
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

#section-code-main{
  width: 80%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: justify;
}
#section-code-main h2{
  text-align: center;
  display: flex;
  font-size: 1.5em;
  justify-content: center;
}

#section-code-main input{
  padding: 10px;
}

.container{
  flex-direction: column;
  height: 100vh;
}

input{
  color: black;
}


#retour{
  background-color: rgb(252, 6, 6);
  width: 100%;
  color: white;
  text-align: center;
  padding: 10px;
  font-weight: 800;
  transition: 0.3s;
}

#retour:hover{
  transition: 0.3s;
  cursor: pointer;
  background-color: rgb(172, 3, 3);


}
</style>