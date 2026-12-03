import React from 'react';

export default function CarteMateriel({ nom, categorie, mode }) {
  return (
    <>
      {mode === "detaille" ? (
        <>
          <p>{nom}</p>
          <p>{categorie}</p>
        </>
      ) : (
        <p>{nom}</p>
      )}
    </>
  );
}