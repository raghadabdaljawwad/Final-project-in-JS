
export class EventBus {
  constructor(){ this.map = new Map(); }
  on(evt, cb){ (this.map.get(evt) || this.map.set(evt, new Set()).get(evt)).add(cb); return () => this.off(evt, cb); }
  off(evt, cb){ const set = this.map.get(evt); if(set){ set.delete(cb); if(set.size===0) this.map.delete(evt); } }
  emit(evt, payload){ const set = this.map.get(evt); if(set){ set.forEach(cb => { try { cb(payload); } catch(e){ console.error(e); } }); } }
}
export const bus = new EventBus();
