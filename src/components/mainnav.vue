<template>
  <nav class="navbar">

    <div class="logo-contenedor">

      <img
        src="/img/logo-clinica.jpeg"
        alt="Logo"
        class="logo"
      >

      <div>

        <h2>
          Consultorio de la Dra. Conchita Campaña
        </h2>

        <p>
          Sonrisas saludables
        </p>

      </div>

    </div>

  </nav>
</template>

<style scoped>

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;

  background: white;
  padding: 20px 35px;

  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);

  margin-bottom: 30px;
}

.logo-contenedor {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 50%;
}

h2 {
  margin: 0;
  color: #0f172a;
}

p {
  margin: 0;
  color: #64748b;
}

</style>