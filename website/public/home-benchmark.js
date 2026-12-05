(() => {
  'use strict';
  const root = document.getElementById('benchmark');
  const data = window.HUMANO_LEADERBOARD_DATA;
  if (!root || !data) return;
  const valid = v => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
  const complete = (row, board) => valid(row.reportedAverage) && Array.isArray(row.scores) && Array.isArray(board.columns) && row.scores.length === board.columns.length && board.columns.every((_, i) => valid(row.scores[i]));
  const make = (tag, cls, text) => { const el = document.createElement(tag); if(cls) el.className=cls; if(text !== undefined) el.textContent=text; return el; };
  for (const split of ['id','ood']) {
    const target = root.querySelector(`[data-hb-split="${split}"]`);
    const board = data.published?.[split === 'id' ? 'idResults' : 'oodResults'];
    if (!target || !Array.isArray(board?.rows)) continue;
    const ranked = board.rows.filter(row=>complete(row,board)).sort((a,b)=>b.reportedAverage-a.reportedAverage || a.model.localeCompare(b.model));
    const top = ranked.map(row=>({row,rank:1+ranked.filter(other=>other.reportedAverage>row.reportedAverage).length})).filter(item=>item.rank<=3);
    target.replaceChildren();
    if (!top.length) {target.append(make('p','','No complete results published yet.'));continue;}
    const list = make('ol'); list.setAttribute('aria-label','Top three ranked places by reported average');
    for(const {row,rank} of top){
      const li=make('li'), number=make('span','hb-rank',String(rank).padStart(2,'0')); number.dataset.rank=String(rank);number.setAttribute('aria-label',`Rank ${rank}`);
      li.append(number,make('span','hb-model',row.model),make('span','hb-score',row.reportedAverage.toFixed(1)+'%'));list.append(li);
    }
    target.append(list,make('p','hb-count',`${ranked.length} ranked ${ranked.length===1?'model':'models'} · Top 3 places shown (ties included)`));
  }
  const status=root.querySelector('#hb-joint-status');
  if(status){const first=['id','ood'].find(split=>{const b=data.benchmark?.joint?.[split];return b?.rows?.some(r=>complete(r,b));});if(first){const a=make('a','','View Joint protocol results ↗');a.href=`./benchmark.html?protocol=joint&split=${first}#leaderboard`;status.replaceChildren(a);}else status.textContent='Joint protocol · Results forthcoming';}
})();
