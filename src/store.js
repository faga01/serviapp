import { create } from 'zustand';

export const useTecnicosStore = create((set) => ({
  // Estado (como los useState, pero globales)
  tecnicos: [],
  cargando: true,
  error: null,

  // Acciones (las funciones que modifican el estado)
  setTecnicos: (data) => set({ tecnicos: data }),
  setCargando: (valor) => set({ cargando: valor }),
  setError: (msg) => set({ error: msg }),
}));