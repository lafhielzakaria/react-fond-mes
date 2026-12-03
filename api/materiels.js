export default async function getMateriels (){
    const res  = await fetch ("../public/materiels.json",{
       headers: {
      'Content-Type': 'application/json',
    },
    });
    return res.json();
}