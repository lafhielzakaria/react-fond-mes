import React, { useEffect, useState } from 'react';
export default function CarteMateriel ({id , nom , categorie}){
    return(
        <>
        
        <p>{nom} - {categorie}</p>
        </>
    )
}