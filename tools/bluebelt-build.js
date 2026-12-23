const fs=require('fs'),S=__dirname+'/../src/';const {L,W}=require('./bluebelt-build-levels.js');const par=JSON.parse(fs.readFileSync(__dirname+'/bluebelt-par.json'));
L.forEach(l=>{l.par=par[l.name];if(!l.par)throw l.name;if(!l.signs.length)delete l.signs});
const gold=L.reduce((a,l)=>a+l.map.join('').split('G').length-1,0);
const levels='/* BLUE PHONE EDIT: every level, checked by a solver that plays the real rules. */\nconst WORLDS='+JSON.stringify(W)+',GOLD='+gold+',LEVELS=[\n'+L.map(l=>'{name:'+JSON.stringify(l.name)+',world:'+l.world+',par:'+l.par+(l.signs?',signs:'+JSON.stringify(l.signs):'')+',map:[\n'+l.map.map(r=>JSON.stringify(r)).join(',\n')+']}').join(',\n')+'\n];\n';
fs.writeFileSync(S+'bluebelt-levels.js',levels);
const R=f=>fs.readFileSync(S+f,'utf8');const code=t=>[R('bluebelt-engine.js').replace(/if\(typeof module[^\n]*\n/,''),levels,R('bluebelt-audio.js'),R('bluebelt-game.js').replace('/*@@TEST@@*/',t?'window.BB={get g(){return g},start,scene,logo,words,get sv(){return sv},set mode(m){mode=m;tick=0},step,render,load,goTitle,emit,ninja,cx,resize,get cam(){return[camX,camY,T]},pad,full(){VH=H},shoeArt,backdrop};if(location.hash==="#still")return;':'')].join('\n');
const page=t=>R('bluebelt-shell.html').replace('//@@CODE@@',()=>code(t));
fs.writeFileSync(__dirname+'/../bluebelt-v1.html',page(false));fs.writeFileSync('/tmp/bbtest.html',page(true));console.log('gold',gold,'bytes',page(false).length);
