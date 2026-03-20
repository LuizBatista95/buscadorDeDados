import React from 'react';
import { Buscador } from './components/Buscador.jsx';
import './index.css';

export function App() {
  const [showBuscador, setShowBuscador] = React.useState(false);

  return (
    <div className='container'>
      <h1>Buscador de Usuários</h1>
      {showBuscador && <Buscador />}
      <button onClick={() => setShowBuscador(!showBuscador)}>
        {showBuscador ? 'Ocultar Buscador' : 'Mostrar Buscador'}
      </button>
    </div>
  );
}
