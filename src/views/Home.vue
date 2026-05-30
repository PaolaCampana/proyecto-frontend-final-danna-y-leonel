<script setup>
import { RouterLink } from 'vue-router'
import { useCitasStore } from '../store/citasStore'

const citasStore = useCitasStore()
const citas = citasStore.citas

const eliminarCita = (id) => {
  if (confirm('¿Cancelar esta cita?')) {
    citasStore.eliminarCita(id)
  }
}

</script>

<template>
  <div class="home">
    <!-- fondo -->
    <section class="hero">
      <div class="hero-texto">
        <h1>Bienvenido/a al consultorio de la Dra. Conchita Campaña</h1>
        <p>Cuidamos la salud y sonrisa de toda tu familia.</p>
        
        <RouterLink to="/citas">
          <button class="btn-agendar-principal">
             Agendar cita
          </button>
        </RouterLink>
      </div>
    </section>





    <!-- SERVICIOS -->
    <section class="servicios">
      <h2>Servicios Dentales</h2>
      <div class="cards">
        <div class="card">
          <h3>Limpieza Dental</h3>
          <p>Higiene y prevención dental.</p>
        </div>
        <div class="card">
          <h3>Ortodoncia</h3>
          <p>Corrección y alineación dental.</p>
        </div>
        <div class="card">
          <h3>Blanqueamiento</h3>
          <p>Mejora estética y sonrisa brillante.</p>
        </div>
      </div>
    </section>





    <!-- NOSOTROS -->
    <section class="nosotros">
      <h2>Sobre Nosotros</h2>
      <p>
        Somos una clínica dental familiar comprometida con el bienestar,
        atención y salud de nuestros pacientes.
      </p>
    </section>





    <!-- HIGIENE -->
    <section class="higiene">
      <h2>Recomendaciones de higiene dental</h2>
      <div class="higiene-grid">
        <div class="item">Cepíllate los dientes 2-3 veces al día</div>
        <div class="item">Usa hilo dental diariamente</div>
        <div class="item">Enjuague bucal después del cepillado</div>
        <div class="item">Evita exceso de azúcar</div>
        <div class="item">Mantente bien hidratado</div>
        <div class="item">Visita al dentista cada 6 meses</div>
        <div class="item">Cambia tu cepillo de dientes cada 3 meses</div>
      </div>
    </section>




    <!-- UBICACIÓN -->
    <section class="ubicacion">
      <h2>Ubicación del Consultorio</h2>
      <img src="/img/ubi-clinica.jpeg" alt="Consultorio" class="consultorio-img">
      <p>
        Stanza Solare, calle Sorano #4084<br>
        Culiacán, Sinaloa
      </p>
      <p>
        Lunes a Viernes<br>
        14:00 - 21:00
      </p>
    </section>




    <!-- SECCIÓN DE MIS CITAS AGENDADAS -->
    <section class="mis-citas">
      <h2> Mis Citas Agendadas</h2>
      
      <div v-if="citas.length === 0" class="no-citas">
        <p>No hay citas agendadas aún.</p>
        <RouterLink to="/citas">
          <button class="btn-agendar-primera">
            ➕ Agendar primera cita
          </button>
        </RouterLink>
      </div>

      <div v-else class="lista-citas">
        <div v-for="cita in citas" :key="cita.id" class="cita-card">
          <div class="cita-info">
            <h3>{{ cita.nombre }}</h3>
            <p><strong> Teléfono:</strong> {{ cita.telefono }}</p>
            <p><strong> Fecha:</strong> {{ cita.fecha }}</p>
            <p><strong> Hora:</strong> {{ cita.hora }}</p>
            <p><strong> Servicio:</strong> {{ cita.servicio }}</p>
            <p class="fecha-registro"><strong> Registrada:</strong> {{ cita.fechaRegistro }}</p>
          </div>
          <button @click="eliminarCita(cita.id)" class="btn-eliminar">
             Cancelar cita
          </button>
        </div>
      </div>
    </section>



    <!-- FOOTER -->
    <footer>
      <p>Dra. Conchita Campaña © 2026</p>
      <p>Teléfono: 667-163-5848</p>
    </footer>
  </div>
</template>



<style scoped>

.home {
  font-family: Arial, sans-serif;
}


.hero {
  background: #42b983; 
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.hero-texto {
  max-width: 600px;
  margin: 0 auto;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.hero p {
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.btn-agendar-principal {
  background: white;
  color: #42b983;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-agendar-principal:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

/* Servicios */
.servicios {
  padding: 60px 20px;
  background: #f8f9fa;
  text-align: center;
}

.servicios h2 {
  font-size: 2rem;
  margin-bottom: 40px;
  color: #2c3e50;
}

.cards {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  width: 250px;
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card h3 {
  color: #42b983;
  margin-bottom: 15px;
}

/* Nosotros */
.nosotros {
  padding: 60px 20px;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.nosotros h2 {
  font-size: 2rem;
  margin-bottom: 20px;
  color: #2c3e50;
}

/* Higiene */
.higiene {
  padding: 60px 20px;
  background: #f8f9fa;
  text-align: center;
}

.higiene h2 {
  font-size: 2rem;
  margin-bottom: 40px;
  color: #2c3e50;
}

.higiene-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.item {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Ubicación */
.ubicacion {
  padding: 60px 20px;
  text-align: center;
}

.ubicacion h2 {
  font-size: 2rem;
  margin-bottom: 30px;
  color: #2c3e50;
}

.consultorio-img {
  width: 100%;
  max-width: 600px;
  border-radius: 12px;
  margin: 20px 0;
}

/* Mis Citas */
.mis-citas {
  max-width: 1200px;
  margin: 3rem auto;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 16px;
}

.mis-citas h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
}

.no-citas {
  text-align: center;
  padding: 3rem;
}

.btn-agendar-primera {
  background: #42b983;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 15px;
}

.lista-citas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.cita-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.cita-card:hover {
  transform: translateY(-4px);
}

.cita-info h3 {
  color: #2c3e50;
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #42b983;
}

.cita-info p {
  margin: 0.5rem 0;
  color: #555;
}

.fecha-registro {
  font-size: 12px;
  color: #95a5a6;
  margin-top: 10px;
}

.btn-eliminar {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 1rem;
  width: 100%;
  font-size: 0.9rem;
}

.btn-eliminar:hover {
  background: #c0392b;
}

/* Footer */
footer {
  background: #2c3e50;
  color: white;
  text-align: center;
  padding: 30px;
  margin-top: 40px;
}

footer p {
  margin: 5px 0;
}
</style>