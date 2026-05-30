// src/store/citasStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCitasStore = defineStore('citas', () => {
  const citas = ref([])

  const agregarCita = (nuevaCita) => {
    const citaConId = {
      id: Date.now(),
      ...nuevaCita,
      fechaRegistro: new Date().toLocaleString()
    }
    citas.value.push(citaConId)
    guardarEnLocalStorage()
  }

  const eliminarCita = (id) => {
    citas.value = citas.value.filter(cita => cita.id !== id)
    guardarEnLocalStorage()
  }

  const guardarEnLocalStorage = () => {
    localStorage.setItem('citas', JSON.stringify(citas.value))
  }

  const cargarCitas = () => {
    const citasGuardadas = localStorage.getItem('citas')
    if (citasGuardadas) {
      citas.value = JSON.parse(citasGuardadas)
    }
  }

  cargarCitas()

  return { citas, agregarCita, eliminarCita }
})