const KEY = 'bustan-aldad-player-v1';
const fresh = () => ({points:0, growth:0, answered:0, correct:0, completed:[], badges:[]});
export function loadState(){
  try { const saved=JSON.parse(localStorage.getItem(KEY)); return saved && typeof saved==='object' ? {...fresh(),...saved} : fresh(); }
  catch { return fresh(); }
}
export function saveState(state){ try { localStorage.setItem(KEY,JSON.stringify(state)); } catch { /* Private browsing/storage limits: keep session playable. */ } }
export function stageFor(growth){
  if(growth>=100) return ['الشجرة المثمرة','🌳'];
  if(growth>=65) return ['الشجرة النامية','🌲'];
  if(growth>=35) return ['الشتلة','🌿'];
  if(growth>=10) return ['البرعم','🌱'];
  return ['البذرة','🌰'];
}
