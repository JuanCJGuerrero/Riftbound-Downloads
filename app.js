'use strict';
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
const repo='https://github.com/JuanCJGuerrero/Riftbound-Downloads';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const lore=[
['Jurou guardar as muralhas mesmo depois que o último portão caiu.','Swore to guard the walls even after the last gate fell.'],
['Trouxe da Caldeira Solar uma brasa que nunca se apaga.','Brought an undying ember back from the Solar Cauldron.'],
['Aprendeu os nomes dos mortos. Agora, eles respondem ao chamado.','Learned the names of the dead. Now they answer the call.'],
['Atravessou a fenda e deixou a própria sombra do outro lado.','Crossed the rift and left a shadow on the other side.'],
['Cada peça da armadura veio de uma máquina que ela mesma construiu.','Every plate of her armor came from a machine she built herself.'],
['Viu o fim de cada expedição e ainda assim escolheu partir.','Saw the end of every expedition and chose to go anyway.'],
['No desfiladeiro, o eco de um disparo ainda carrega seu nome.','A gunshot still echoes his name through the canyon.'],
['Roubou um segundo da Torre das Horas. Faz bom uso dele.','Stole a second from the Tower of Hours. Makes it count.'],
['Conhece o som de cada folha e o silêncio antes da emboscada.','Knows the sound of every leaf and the hush before an ambush.'],
['Onde seus pés tocam a terra partida, a floresta volta a crescer.','Where these feet touch broken ground, the forest grows anew.'],
['Carrega nos machados o juramento de um clã perdido.','Carries the oath of a lost clan in two axes.'],
['Ouviu a tempestade pronunciar seu nome e respondeu com um raio.','Heard the storm call her name and answered with lightning.'],
['Acende uma vela no brejo para cada segredo que a lua revela.','Lights a candle in the marsh for every secret the moon reveals.'],
['As marés levaram seu palco. A música seguiu com ele.','The tides swept his stage away. The music went with him.'],
['Deixou o bastião ao amanhecer para cumprir uma velha promessa.','Left the bastion at dawn to keep an old promise.'],
['Escapou do Fosso Escarlate. A fome escapou junto.','Escaped the Scarlet Pit. His hunger escaped with him.'],
['Salvou uma única rosa quando o Palácio de Vidro se partiu.','Saved a single rose when the Glass Palace shattered.'],
['Desceu do Sétimo Céu para decidir o destino dos mortais.','Descended from the Seventh Heaven to judge the fate of mortals.'],
['Conta os golpes pelo número de pétalas que caem da ponte.','Counts his strikes by the petals falling from the bridge.'],
['Ainda ouve o coração de cada convidado do último baile.','He still hears the heartbeat of every guest at the last ball.'],
['Sob a armadura, carrega o fogo da primeira ninhada.','Beneath her armor burns the fire of the first brood.'],
['Seu navio afundou há cem anos. A tripulação ainda atende ao chamado.','His ship sank a century ago. The crew still answers his call.'],
['Acordou quando a sombra da fenda cobriu o sol da necrópole.','He awoke when the rift cast a shadow over the sunlit necropolis.'],
['Conhece o caminho de volta até para quem já se perdeu no vazio.','He knows the way home even for those lost to the void.']];
const shots=[['Legião do Firmamento','Host of Heaven'],['Forja das Cinzas','Ashen Forge'],['Lua de Absinto','Wormwood Moon'],['Câmara secreta','Secret chamber'],['Bosque Lunar','Moonlit Grove'],['O mercador','The merchant']];
const notes202=["Os 48 caminhos dos 24 guardiões foram rebalanceados. A cura em área passou de 14 para 8 PV, a proteção de 1 para 0,6 segundo e a lentidão de 3 para 2 segundos. A torre auxiliar dura 4 segundos. O mercador bloqueia a compra de carga enquanto a suprema está em recarga. Para jogar em grupo, todos devem usar a 2.0.2.","All 48 paths across 24 guardians have been rebalanced. Area healing dropped from 14 to 8 HP, protection from 1 to 0.6 seconds, and slow duration from 3 to 2 seconds. The extra turret lasts 4 seconds. The merchant blocks charge purchases while your ultimate is on cooldown. Everyone in a party should use 2.0.2."];
const notes201=["Escolha um dos dois caminhos da habilidade de cada guardião no nível 4 e aprimore-o no nível 9. A 2.0.1 corrige os marcadores dos eventos no Tab, o crédito dos abates em grupo, a fase Eclipse dos chefes e as recompensas do infinito após a vitória. Aperte C para recolher ou reabrir as cartas durante o combate. A preparação das atualizações de rede ficou mais leve para grupos próximos. Todos na sala devem usar a versão 2.0.1.", "Choose one of two skill paths for each guardian at level 4 and upgrade it at level 9. Version 2.0.1 fixes event markers on the Tab map, shared kill credit, the Eclipse boss phase and endless rewards after victory. Press C to hide or show cards during combat. Nearby teammates now share more of the host’s networking work. Everyone in the room must use version 2.0.1."];
const notes1130=["Lendas da Fenda traz oito guardiões para desbloquear individualmente. Procure a coroa da Princesa nos baús e consulte as pistas na aba Relíquias do Códice. As descobertas ficam salvas mesmo na derrota. Na Maestria, use Rift Shards para comprar melhorias permanentes para cada guardião. Para jogar em grupo, todos devem atualizar para a 1.13.0 pelo menu principal ou baixar o pacote da sua plataforma.", "Legends of the Rift introduces eight guardians to unlock individually. Find the Princess’s crown in chests and look for hints under Relics in the Codex. Discoveries persist even after defeat. Spend Rift Shards in Guardian mastery to buy permanent upgrades for each guardian. For co-op, everyone should update to 1.13.0 from the main menu or download the package for their platform."];
const notes1112=["Explore cinco regiões com abismos irregulares, lagos e pontes adaptadas às margens. As fortalezas conquistadas dão cobertura por 24 segundos. O elenco agora tem 24 guardiões. Para atualizar de uma versão sem o botão, baixe e extraia o pacote uma vez. Nas próximas versões, use Atualizar e reiniciar no menu principal. Todos na sala devem usar a mesma versão.", "Explore five regions with irregular chasms, lakes and bridges fitted to the shoreline. Captured forts provide covering fire for 24 seconds. Choose from 24 guardians. If your version has no update button, download and extract the package once. For future releases, use Update and restart in the main menu. All players in a room must use the same version."];
const notes195=["Os 33 inimigos de Riftbound ganharam arte nova em pixel art, com 27 quadros por criatura e movimentos próprios para os seis chefes. As animações mostram a preparação, o golpe e a derrota. A atualização também traz as habilidades e supremas refeitas dos 18 guardiões, a nova torreta do Engenheiro, ajustes de áudio, uma fonte mais legível e o painel de FPS e ping na tecla N. Para jogar em grupo, todos precisam usar a versão 1.9.5.", "All 33 enemies have new pixel art, with 27 frames per creature and distinct animations for all six bosses. Watch for the windup, strike and defeat animations. This update also includes reworked abilities and ultimates for all 18 guardians, the Engineer’s new turret, audio adjustments, a clearer pixel font and an FPS and ping display toggled with N. Everyone in a multiplayer session needs version 1.9.5."];
const notes194=["O Abismo cooperativo ganhou ondas que se ajustam ao grupo e ataques mais espaçados. Segure F para reanimar um aliado em 1,8 s ou chame outra pessoa para reduzir o tempo a 0,9 s. Quem volta ganha 4 s de proteção. Há três novas cartas de resgate, efeitos em pixel art e estatísticas de rede na tecla B. Todos na sala precisam usar a versão 1.9.4.","Co-op Abyss now adjusts waves to your party and spaces out incoming attacks. Hold F to revive an ally in 1.8 seconds, or team up to cut it to 0.9 seconds. Revived allies get 4 seconds of protection. Discover three new rescue cards, pixel art effects and network stats with B. Everyone in the room needs version 1.9.4."];
const notes=['Seis novos guardiões se juntam à expedição. A Anja recebe um novo tema, Sétimo Céu. O jogo chega a 18 personagens e 227 cartas, com ajustes de progressão, mudanças na loja e novas salas secretas.','Six new guardians join the expedition. The Angel gets a new theme, Seventh Heaven. Discover 18 characters and 227 cards, revised progression, a reworked shop and new secret chambers.'];
let lang=0,selected=0,shot=0,song=0,releases=[],castAt=0;
try{lang=Number(localStorage.getItem('rb-lang')==='1')}catch{}
const t=a=>a[lang], audio=$('audio');
function button(parent,handler){
 const b=document.createElement('button');b.onclick=handler;$(parent).append(b);return b;
}
const labels={zoomPreview:["Ampliar tela de evolução","Expand skill selection"],sound:['Tocar música','Play music'],seek:['Posição','Seek'],tracks:['Faixa','Track'],prevSong:['Faixa anterior','Previous track'],nextSong:['Próxima faixa','Next track'],back:['Anterior','Previous'],next:['Próxima','Next'],expand:['Ampliar captura','Expand screenshot'],lang:['Mudar idioma','Change language']};
const icons=heroes.map((h,i)=>{
 const b=button('roster',()=>choose(i));
 b.innerHTML='<span class="sprite"></span>';
 b.style.setProperty('--row',100*i/(heroes.length-1)+'%');
 b.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  const n=(i+heroes.length+(e.key==='ArrowLeft'?-1:1))%heroes.length;
  icons[n].focus();choose(n);
 };
 return b;
});
function choose(i){
 selected=i;castAt=performance.now();const h=heroes[i];
 icons.forEach((b,n)=>{
  b.classList.toggle('selected',n===i);b.setAttribute('aria-pressed',n===i);
  b.title=t(heroes[n].name);b.setAttribute('aria-label',b.title);
 });
 $('stage').style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*100/(Math.ceil(heroes.length/4)-1))+'%';
 $('fighter').style.setProperty('--row',i*100/(heroes.length-1)+'%');
 for(const [key,value] of Object.entries({name:h.name,skill:h.bio,role:h.role,story:lore[i],ability:h.power,ult:h.ult,place:h.place}))$(key).textContent=t(value);
 $('count').textContent=String(i+1).padStart(2,'0')+' / '+heroes.length;
 $('pathA').textContent=t(h.paths[0]);$('pathB').textContent=t(h.paths[1]);
 playback();
}
setInterval(()=>{
 const frame=motion.matches?0:Math.floor(performance.now()/215)%4;
 const elapsed=performance.now()-castAt;
 const f=!motion.matches&&elapsed<680?4+Math.floor(elapsed/170):frame;
 $('fighter').style.setProperty('--pos',100*f/7+'%');
 icons.forEach((b,i)=>b.style.setProperty('--pos',100*((b.matches(':hover')||i===selected)?frame:0)/7+'%'));
},105);
for(const key of ['stars','sparks']){
 for(let i=0;i<46;i++){
  const p=document.createElement('i'),s=i%4+2;
  p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*100+'%;top:'+Math.random()*105+'%;color:'+(i%3?'#ffe388':'#78ffdd')+';animation-duration:'+(4+Math.random()*6)+'s;animation-delay:-'+Math.random()*9+'s';
  $(key).append(p);
 }
}
const thumbs=shots.map((s,i)=>{
 const b=button('thumbs',()=>show(i));
 b.innerHTML='<img alt="" loading="lazy" src="assets/shot'+i+'.png">';
 return b;
});
function show(i){
 shot=(i+shots.length)%shots.length;
 thumbs.forEach((b,n)=>{b.classList.toggle('selected',shot===n);b.setAttribute('aria-label',t(shots[n]));b.setAttribute('aria-pressed',shot===n)});
 $('screen').src='assets/shot'+shot+'.png';$('screen').alt=$('caption').textContent=t(shots[shot]);
 if($('viewer').open){$('large').src=$('screen').src;$('large').alt=t(shots[shot])}
}
$('back').onclick=()=>show(shot-1);$('next').onclick=()=>show(shot+1);
$('expand').onclick=()=>{$('viewer').showModal();show(shot)};
$('zoomPreview').onclick=()=>{
 $('large').src=$('choiceArt').src;$('large').alt=$('choiceArt').alt;
 $('viewer').showModal();
};
$('viewer').onkeydown=e=>{if($('large').src===$('choiceArt').src)return;if(e.key==='ArrowRight')show(shot+1);if(e.key==='ArrowLeft')show(shot-1)};
$('help').onclick=()=>$('install').showModal();
all('dialog').forEach(d=>{d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});
const songFor=i=>i+1+(i>=12?1:0);
function songs(){
 const tracks=heroes.map(h=>t(h.name)+' • '+t(h.place));
 tracks.unshift('Riftbound • Menu');tracks.splice(13,0,t(['Monarca da Fenda','Rift Monarch']));
 $('tracks').replaceChildren(...tracks.map((v,i)=>new Option(String(i+1).padStart(2,'0')+'  '+v,i)));
 $('tracks').value=song;
}
function playback(){
 const active=!audio.paused;
 const label=active?t(['Pausar música','Pause music']):t(labels.sound);
 $('sound').title=label;
 for(const id of ['sound','play'])$(id).setAttribute('aria-label',label);
 $('waves').setAttribute('d',active?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6');
 $('play').textContent=active?'Ⅱ':'▶';
 $('theme').lastElementChild.textContent=active&&song===songFor(selected)?t(['Pausar tema','Pause theme']):t(['Ouvir tema','Play theme']);
 document.body.classList.toggle('playing',active);
}
function listen(n,force=false){
 const total=$('tracks').options.length;
 n=(n+total)%total;
 $('error').textContent='';
 if(n===song&&audio.src&&!force&&!audio.paused){audio.pause();return}
 if(n!==song||!audio.src||force){song=n;audio.src='music/'+(song+1)+'.mp3';$('tracks').value=song;$('seek').value=0}
 // Some mobile browsers ignore HTMLMediaElement.volume.
 if(!context && needsGain && window.AudioContext){
  context=new AudioContext();
  gain=context.createGain();
  gain.gain.value=volume/100;
  context.createMediaElementSource(audio).connect(gain).connect(context.destination);
 }
 if(context && context.state!=='running')context.resume();
 audio.play().catch(e=>{if(e.name!=='AbortError')$('error').textContent=t(['Não foi possível reproduzir esta faixa.','Could not play this track.'])});
}
const volumeSliders=all('.volume input');
let volume=15, context, gain;
try{
 const saved=localStorage.getItem('rb-volume');
 if(saved!==null && /^([0-9]{1,2}|100)$/.test(saved))volume=Number(saved);
}catch{}
let needsGain=false;
try{
 audio.volume=.15;
 needsGain=Math.abs(audio.volume-.15)>.001;
}catch{needsGain=true}
function setVolume(percent){
 volume=percent;
 if(gain)gain.gain.value=volume/100;
 else if(!needsGain)audio.volume=volume/100;
 for(const slider of volumeSliders){
  slider.value=volume;
  slider.setAttribute('aria-valuetext',volume+'%');
  slider.nextElementSibling.textContent=volume+'%';
 }
}
setVolume(volume);
for(const slider of volumeSliders)slider.oninput=()=>{
 setVolume(slider.valueAsNumber);
 try{localStorage.setItem('rb-volume',String(volume))}catch{}
};
audio.onplay=audio.onpause=playback;audio.onended=()=>listen(song+1,true);
audio.ontimeupdate=()=>{const v=audio.currentTime;$('clock').textContent=Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');if(audio.duration)$('seek').value=v/audio.duration*1000};
$('seek').oninput=e=>{if(audio.duration)audio.currentTime=e.target.value/1000*audio.duration};
$('play').onclick=$('sound').onclick=()=>listen(song);
$('theme').onclick=()=>listen(songFor(selected));
$('prevSong').onclick=()=>listen(song-1,true);$('nextSong').onclick=()=>listen(song+1,true);
$('tracks').onchange=e=>listen(Number(e.target.value),true);
function updates(){
 const list=releases.length?releases:[{tag_name:'v2.0.2'},{tag_name:'v2.0.1'}];
 $('preview').hidden=list[0].tag_name!=='v2.0.2';
 $('updates').replaceChildren();
 list.slice(0,6).forEach((r,i)=>{
  const box=document.createElement('details'),heading=document.createElement('summary'),p=document.createElement('p'),a=document.createElement('a');
  heading.textContent='Riftbound '+r.tag_name+(i?'':'  •  '+t(['Versão atual','Current release']));
  p.textContent=r.tag_name==='v2.0.2'?t(notes202):r.tag_name==='v2.0.1'?t(notes201):r.tag_name==='v1.13.0'?t(notes1130):r.tag_name==='v1.11.2'?t(notes1112):r.tag_name==='v1.9.5'?t(notes195):r.tag_name==='v1.9.4'?t(notes194):r.tag_name==='v1.9.3'?t(notes):(r.body||'').replace(/[#*`]/g,'').slice(0,1800);
  a.textContent=t(['Notas da versão ↗','Release notes ↗']);a.href=repo+'/releases/tag/'+encodeURIComponent(r.tag_name);a.className='textbtn';
  box.open=i===0;box.append(heading,p,a);$('updates').append(box);
 });
}
function language(n){
 lang=n;
 $('choiceArt').src=n?'assets/evolution-202-en.png':'assets/evolution-202.png';
 $('choiceArt').alt=t(['Falange ou Aríete','Phalanx or Ram']);
 document.documentElement.lang=n?'en':'pt-BR';
 document.title=t(['Riftbound • Roguelite cooperativo','Riftbound • Co-op roguelite']);
 $('language').textContent=n?'EN':'PT';$('lang').firstElementChild.classList.toggle('us',!!n);
 all('[data-en]').forEach(el=>{el.dataset.pt??=el.textContent;el.textContent=n?el.dataset.en:el.dataset.pt});
 for(const [id,label] of Object.entries(labels))$(id).setAttribute('aria-label',t(label));
 all('.close').forEach(b=>b.setAttribute('aria-label',t(['Fechar','Close'])));
 document.querySelector('.scroll').setAttribute('aria-label',t(['Guardiões','Guardians']));
 $('languages').hidden=true;choose(selected);show(shot);songs();updates();
}
function toggleMenu(open){$('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open)}
$('menu').onclick=()=>toggleMenu(!$('links').classList.contains('open'));
$('lang').onclick=()=>{$('languages').hidden=!$('languages').hidden};
all('[data-lang]').forEach(b=>b.onclick=()=>{language(+b.dataset.lang);try{localStorage.setItem('rb-lang',lang)}catch{}});
document.addEventListener('click',e=>{if(!e.target.closest('#lang'))$('languages').hidden=true;if(!e.target.closest('#menu'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMenu(false);$('languages').hidden=true}});
function scrollPage(){
 const y=scrollY;
 if(!motion.matches&&y<900)$('inicio').style.setProperty('--offset',y*.12+'px');
 let link=0;
 all('nav a').forEach((a,i)=>{if($(a.hash.slice(1)).getBoundingClientRect().top<innerHeight*.43)link=i});
 if(y+innerHeight>=document.documentElement.scrollHeight-3)link=4;
 all('nav a').forEach((a,i)=>a.classList.toggle('on',i===link));
}
window.addEventListener('scroll',scrollPage,{passive:true});
language(lang);scrollPage();
fetch('https://api.github.com/repos/JuanCJGuerrero/Riftbound-Downloads/releases?per_page=15').then(r=>r.ok?r.json():[]).then(data=>{
 releases=data.filter(r=>!r.prerelease&&!r.draft);
 if(releases.length){document.querySelector('.ver').textContent=releases[0].tag_name;updates()}
}).catch(()=>{});
