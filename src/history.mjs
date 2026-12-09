export function requestSnapshot(o,total,id){
 if(!Number.isFinite(total)||total<0)throw new Error('Invalid total');
 const {mode,visits,nationality,package:pkg,workers,hours,supplies,sameWorker}=o;
 return {id,mode,visits,nationality,package:pkg,workers,hours,supplies,sameWorker:Boolean(sameWorker),total};
}
export function historyMetrics(items){return {requests:items.length,visits:items.reduce((n,x)=>n+x.visits,0)};}
export function repeatFields(r){const {mode,visits,nationality,package:pkg,workers,hours,supplies,sameWorker}=r;return {mode,visits,nationality,package:pkg,workers,hours,supplies,sameWorker};}
