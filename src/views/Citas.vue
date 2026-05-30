<script setup>
import { ref } from 'vue'
import { useCitasStore } from '../store/citasStore'
import { useRouter } from 'vue-router'

const citasStore = useCitasStore()
const router = useRouter()

const nombre = ref('')
const telefono = ref('')
const correo = ref('')
const fecha = ref('')
const hora = ref('')
const servicio = ref('')

const mensajeExito = ref('')
const mostrarMensaje = ref(false)

const limpiarFormulario = () => {
  nombre.value = ''
  telefono.value = ''
  correo.value = ''
  fecha.value = ''
  hora.value = ''
  servicio.value = ''
}

const enviarCita = async () => {
  if (
    !nombre.value ||
    !telefono.value ||
    !correo.value ||
    !fecha.value ||
    !hora.value ||
    !servicio.value
  ) {
    alert('Completa todos los campos')
    return
  }

  if (!/^\d{10}$/.test(telefono.value)) {
    alert('El teléfono debe tener 10 dígitos')
    return
  }

  const nuevaCita = {
    nombre: nombre.value,
    telefono: telefono.value,
    correo: correo.value,
    fecha: fecha.value,
    hora: hora.value,
    servicio: servicio.value
  }

  console.log('Enviando cita:', nuevaCita)

  try {
    const respuesta = await fetch(
      'https://proyecto-final-danna-y-leonel.onrender.com/citas',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevaCita)
      }
    )

    const data = await respuesta.json()

    console.log('Respuesta backend:', data)

    if (!respuesta.ok) {
      alert('Error en el servidor')
      return
    }

    if (citasStore?.agregarCita) {
      citasStore.agregarCita(nuevaCita)
    }

    mensajeExito.value = `Cita registrada para ${nombre.value}`
    mostrarMensaje.value = true

    limpiarFormulario()

    setTimeout(() => {
      mostrarMensaje.value = false
    }, 7000)

  } catch (error) {
    console.log('Error:', error)
    alert('No se pudo conectar con el backend')
  }
}

const volverInicio = () => {
  router.push('/')
}

const agendarOtra = () => {
  mostrarMensaje.value = false
}
</script>

<template>
  <div class="contenedor">
    <div class="card">

      <button class="btn-volver" @click="volverInicio">
        Volver
      </button>

      <h1>Agendar Cita Dental</h1>

      <p class="subtitulo">
        Completa los datos para reservar
      </p>

      <div v-if="mostrarMensaje" class="mensaje">
        <h3>{{ mensajeExito }}</h3>

        <button class="btn-otra" @click="agendarOtra">
          Agendar otra cita
        </button>
      </div>

      <form v-else class="formulario" @submit.prevent="enviarCita">

        <input v-model="nombre" placeholder="Nombre completo" required />
        <input v-model="telefono" placeholder="Teléfono" maxlength="10" required />
        <input v-model="correo" type="email" placeholder="Correo electrónico" required />

        <input
          v-model="fecha"
          type="date"
          :min="new Date().toISOString().split('T')[0]"
          required
        />

        <input v-model="hora" type="time" required />

        <select v-model="servicio" required>
          <option disabled value="">Selecciona servicio</option>
          <option>Limpieza Dental</option>
          <option>Ortodoncia</option>
          <option>Blanqueamiento</option>
          <option>Extracción Dental</option>
          <option>Carillas Estéticas</option>
        </select>

        <button type="submit" class="btn-confirmar">
          Confirmar cita
        </button>
      </form>

      <div class="contador">
        Total citas: {{ citasStore.citas.length }}
      </div>

    </div>
  </div>
</template>

<style scoped>
.contenedor{
  min-height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:#42b983;
  padding:20px;
}

.card{
  width:100%;
  max-width:550px;
  background:white;
  padding:35px;
  border-radius:20px;
  box-shadow:0 15px 40px rgba(0,0,0,0.2);
}

h1{
  text-align:center;
}

.subtitulo{
  text-align:center;
  color:gray;
  margin-bottom:25px;
}

.formulario{
  display:flex;
  flex-direction:column;
  gap:15px;
}

input, select{
  padding:14px;
  border:2px solid #ddd;
  border-radius:10px;
}

.btn-confirmar{
  background:#42b983;
  color:white;
  padding:14px;
  border:none;
  border-radius:10px;
}

.btn-volver{
  background:#2c3e50;
  color:white;
  padding:10px 15px;
  border:none;
  border-radius:8px;
}

.mensaje{
  text-align:center;
  background:#d4edda;
  padding:20px;
  border-radius:12px;
}

.btn-otra{
  margin-top:10px;
  background:#28a745;
  color:white;
  padding:10px;
  border:none;
  border-radius:8px;
}

.contador{
  margin-top:20px;
  text-align:center;
}
</style>