import React, { useState, createContext } from 'react';
import Catalogue from './Catalogue.jsx';

export const MaterielContext = createContext();
export default function App() {
  const [catalogueVisible, setCatalogueVisible] = useState(true);
  const [mode , setMode] = useState("compact");
  return (
     <MaterielContext.Provider value={{mode , setMode}}  >
    <main>
      <h1>Catalogue de matériel</h1>
      <button type="button" onClick={() => setCatalogueVisible(visible => !visible)}>
        {catalogueVisible ? 'Masquer le catalogue' : 'Afficher le catalogue'}
      </button>
      {catalogueVisible && <Catalogue />}
    </main>
    </MaterielContext.Provider>
  );
}
