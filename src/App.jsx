import React, { useState } from 'react';
import useFinanceStore from './store'; // Importamos el store de Zustand

// Importamos los componentes (¡Aún por crear!)
// import Dashboard from './components/Dashboard';
// import TransactionList from './components/TransactionList';
// import BudgetManager from './components/BudgetManager';
// import CategoryManager from './components/CategoryManager';

// CSS Puro
import './App.css';

// --- Componentes "Placeholder" ---
// Crearemos componentes falsos aquí mismo para que el ejemplo funcione
// En un proyecto real, estos estarían en /components/
const Dashboard = () => <div className="page-content"><h2>Dashboard (Reportes Visuales)</h2>{/* Aquí irán los gráficos (ej: Recharts) */}</div>;
const TransactionList = () => <div className="page-content"><h2>Seguimiento de Gastos</h2>{/* Aquí irá la lista de transacciones y el formulario */}</div>;
const BudgetManager = () => <div className="page-content"><h2>Sistema de Presupuesto</h2>{/* Aquí irá la gestión de presupuestos */}</div>;
const CategoryManager = () => <div className="page-content"><h2>Categorización</h2>{/* Aquí irá la gestión de categorías */}</div>;
// --- Fin de Placeholders ---

function App() {
  // Estado local para manejar la navegación simple (sin React Router por ahora)
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Ejemplo de cómo acceder al estado de Zustand (aunque no lo usemos en este componente)
  const fetchTransactions = useFinanceStore((state) => state.fetchTransactions);

  // Función para renderizar la página actual
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <TransactionList />;
      case 'budgets':
        return <BudgetManager />;
      case 'categories':
        return <CategoryManager />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <nav className="sidebar">
        <h1>Finanzas App</h1>
        <ul>
          <li 
            className={currentPage === 'dashboard' ? 'active' : ''}
            onClick={() => setCurrentPage('dashboard')}
          >
            Dashboard
          </li>
          <li 
            className={currentPage === 'transactions' ? 'active' : ''}
            onClick={() => setCurrentPage('transactions')}
          >
            Transacciones
          </li>
          <li 
            className={currentPage === 'budgets' ? 'active' : ''}
            onClick={() => setCurrentPage('budgets')}
          >
            Presupuestos
          </li>
          <li
            className={currentPage === 'categories' ? 'active' : ''}
            onClick={() => setCurrentPage('categories')}
          >
            Categorías
          </li>
        </ul>
        <button className="sync-button">
          Sincronizar con OCR
        </button>
      </nav>
      
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;