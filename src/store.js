import { create } from 'zustand';

// Definimos la URL de tu API de backend
// (Asegúrate de que tu backend esté corriendo en el puerto 5001)
const API_URL = 'http://localhost:5001/api';

const useFinanceStore = create((set) => ({
  // --- STATE ---
  transactions: [],
  categories: [],
  budgets: [],
  isLoading: false,
  error: null,

  // --- ACTIONS ---

  // Ejemplo de una acción asíncrona para cargar transacciones
  fetchTransactions: async (dateRange = {}) => {
    set({ isLoading: true, error: null });
    try {
      // (Lógica de query params para el rango de fechas iría aquí)
      const response = await fetch(`${API_URL}/transactions`);
      if (!response.ok) throw new Error('Error al cargar transacciones');
      
      const data = await response.json();
      set({ transactions: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // Acción para añadir una transacción manualmente
  addTransaction: async (newTransaction) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTransaction),
      });
      if (!response.ok) throw new Error('Error al crear la transacción');

      const data = await response.json();
      // Añadimos la nueva transacción al estado existente
      set((state) => ({
        transactions: [data, ...state.transactions],
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // Acción para sincronizar con tu API de OCR
  syncFromOCR: async () => {
    set({ isLoading: true, error: null });
    try {
      // Esta es la ruta que tienes que crear en tu backend
      const response = await fetch(`${API_URL}/sync/ocr`, { method: 'POST' });
      if (!response.ok) throw new Error('Error en la sincronización OCR');

      const syncResult = await response.json(); // ej: { imported: 5, duplicates: 2 }
      
      // Después de sincronizar, volvemos a cargar las transacciones
      // (Una mejor V2 solo traería las transacciones nuevas)
      set({ isLoading: false });
      useFinanceStore.getState().fetchTransactions(); // Llamamos a otra acción del store
      
      console.log('Sincronización completada:', syncResult);

    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // (Aquí irían más acciones: fetchCategories, setBudget, etc.)
}));

export default useFinanceStore;