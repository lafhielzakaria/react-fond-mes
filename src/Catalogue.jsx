import React, { useEffect, useState } from 'react';
import getMateriels from '../api/materiels'
import CarteMateriel from '../components/CarteMateriel';
const source = '/materiels.json';

export default function Catalogue() {
  const [materiels, setMateriels] = useState(null);
  const [input, setInput] = useState("");

  useEffect(() => {
    getMateriels()
      .then(d => setMateriels(d))
      .catch(err => console.log(err));
  }, []);

  const filteredMateriels = materiels?.filter(materiel =>
    materiel.nom.toLowerCase().includes(input.toLowerCase().trim())
  );

  return (
    <section aria-label="Catalogue">
      <input
        placeholder="Enter a name"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {filteredMateriels?.map(materiel => (
        <CarteMateriel
          key={materiel.id}
          id={materiel.id}
          nom={materiel.nom}
          categorie={materiel.categorie}
        />
      ))}

      <p>Catalogue à compléter. Source fournie · {source}</p>
    </section>
  );
}
