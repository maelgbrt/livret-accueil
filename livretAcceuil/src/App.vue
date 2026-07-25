<template>
  <body>
    <router-view />
  </body>
</template>

<script setup lang="ts">

</script>

<style>
* {
  padding: 0;
  margin: 0;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
  color: white;

}
header{
  position: relative;
}

body{
  height: 100%;
}

h1,h2,h3{
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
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

header {
  position: relative;
  /* nécessaire pour que .back se positionne par rapport au header */
  display: flex;
  flex-direction: column;
  color: white;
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
</style>