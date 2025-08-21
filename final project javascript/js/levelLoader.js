
export async function loadLevels(){
  try{
    const res = await fetch('./levels.json', { cache: 'no-store' });
    if(!res.ok) throw new Error(`Failed to load levels.json: ${res.status}`);
    const data = await res.json();
    
    if(!Array.isArray(data)) throw new Error('levels.json must be an array');
    return data;
  }catch(err){
    console.error('Level load error:', err);
   
    return [
      {
        name: "Fallback",
        balls: [ { x: 160, y: -40, speed: 2.0, radius: 16 } ],
        powerups: [ { x: 220, y: -120, type: "rapid" } ]
      }
    ];
  }
}
