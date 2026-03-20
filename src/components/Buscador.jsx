import React, { useState, useEffect } from 'react';
import { usuarios } from '../date/date.js';
import style from './buscador.module.css';

export function Buscador() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      const filtered = usuarios.filter((usuario) =>
        usuario.id.toString().includes(query.toString()),
      );

      if (filtered.length === 0) {
        alert('Nenhum usuário encontrado com esse ID.');
        setQuery('');
        return;
      }

      setResults(filtered);
      setLoading(false);
      console.log('Buscando usuários...');
    }, 500); // espera 500ms

    // função de limpeza
    return () => {
      clearTimeout(timer);
      setLoading(true);
      console.log('Cancelando busca anterior...');
    };
  }, [query]);

  return (
    <div className={style.buscador}>
      <input
        className={style.input}
        type='text'
        placeholder='Insira o ID do usuário...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading ? (
        <p className={style.loading}>Carregando...</p>
      ) : (
        <div className={style.results}>
          <h2 className={style.title}>Usuários Encontrados</h2>

          {results.map((usuario) => (
            <React.Fragment key={usuario.id}>
              <ul className={style.usuarioInfo}>
                <li>
                  <strong>ID:</strong> {usuario.id}
                </li>
                <li>
                  <strong>Email:</strong> {usuario.email}
                </li>
                <li>
                  <strong>Data de Nascimento:</strong>
                  {new Date(usuario.dataNascimento).toLocaleDateString('pt-BR')}
                </li>
              </ul>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
