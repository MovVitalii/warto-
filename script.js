var I={
team:'<circle cx="12" cy="8" r="3"/><circle cx="5" cy="10" r="2"/><circle cx="19" cy="10" r="2"/><path d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6M1.5 18c0-2 1.5-3.5 3.5-3.5M22.5 18c0-2-1.5-3.5-3.5-3.5"/>',
heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
bolt:'<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>',
up:'<path d="M3 20h4v-5h4v-5h4V5h6M17 5h4v4"/>',
coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5c0-1 1-1.7 2.5-1.7s2.5.7 2.5 1.7-1 1.5-2.5 1.7-2.5.7-2.5 1.7 1 1.7 2.5 1.7 2.5-.7 2.5-1.7"/>',
talk:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
dot:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/>'};
var V=[
{n:"Jesteśmy jednym zespołem",c:"#5eead4",i:"team",t:"Nasze miejsce pracy jest otwarte i pełne szacunku. Zachęcamy i pomagamy sobie, żeby móc razem zwyciężać. Widzimy szeroką perspektywę i współpracujemy ponad podziałami dzieląc się naszymi umiejętnościami i wiedzą w najlepszym interesie naszej firmy, kreując bezkonkurencyjną wartość dla klienta."},
{n:"Wierzymy w ludzi",c:"#fb7ba2",i:"heart",t:"Jesteśmy najlepsi, jacy możemy być, i wydobywamy to, co najlepsze w każdym z nas i w naszej firmie. Umożliwiamy innym przejmowanie odpowiedzialności i ufamy im, a także przyjmujemy różne punkty widzenia. Słuchamy naszych kolegów i uczymy się od nich"},
{n:"Jesteśmy przedsiębiorcami",c:"#ffb547",i:"bolt",t:"Mamy silne nastawienie na biznes. Jesteśmy ciekawi i kreatywni oraz wykorzystujemy każdą okazję, aby dostosować się do stale zmieniających się potrzeb klientów. Nasze innowacyjne i elastyczne podejście zapewnia najlepszą ofertę i doświadczenie dla klientów"},
{n:"Ciągle się udoskonalamy",c:"#8aa4ff",i:"up",t:"Zawsze chętnie szukamy lepszej drogi rozwoju. Nieustannie poprawiamy się, bazując na opiniach zwrotnych, aby działać, uczyć się i szybko dostosowywać. Codzienne ulepszenia, duże lub małe kroki, mogą zrobić ogromną różnicę"},
{n:"Jesteśmy świadomi kosztów",c:"#9be564",i:"coin",t:"Dokonujemy ostrożnych, zrównoważonych wyborów, odpowiedzialnie wykorzystując zasoby i robiąc więcej mniejszym kosztem. Dbamy o korzystny stosunek jakości do ceny, sprawiając, że zrównoważony styl życia jest dostępny dla każdego."},
{n:"Jesteśmy szczerzy i otwarci",c:"#ff8a5c",i:"talk",t:"Jesteśmy otwarci, szczerzy i pokorni. Zastanawiamy się nad swoim zachowaniem i słuchamy innych. Odzywamy się, ale po podjęciu decyzji zobowiązujemy się do jej realizacji. Jesteśmy gotowi do kwestionowania własnych pomysłów i cieszymy się, że najlepszy pomysł zwycięży."},
{n:"Stawiamy na prostotę",c:"#c58bff",i:"dot",t:"Dążymy do prostoty i przechodzimy od razu do sedna, ponieważ przejrzystość pomaga nam skupić się na tym, co ważne. Nie komplikujemy nadmiernie, dzięki czemu możemy być przejrzyści i skuteczni. Tak naprawdę mniej znaczy więcej"}];
V.push(V.splice(3,1)[0]);var seen={},cur=-1,N=V.length,root=document.documentElement;
var ring=document.getElementById('ring'),nav=document.getElementById('nav'),nodes=[],btns=[];
V.forEach(function(v,k){
 var a=k/N*2*Math.PI-Math.PI/2,x=100+66*Math.cos(a),y=100+66*Math.sin(a);
 var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
 c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',6);c.setAttribute('class','node');
 ring.appendChild(c);nodes.push(c);
 var b=document.createElement('button');b.setAttribute('role','tab');b.style.setProperty('--k',v.c);
 b.innerHTML='<span><svg viewBox="0 0 24 24">'+I[v.i]+'</svg>'+v.n.replace(/^Jesteśmy /,'').replace(/^Stawiamy na /,'')+'</span>';
 b.onclick=function(){pick(k)};nav.appendChild(b);btns.push(b);
});
function pick(k){
 k=(k+N)%N;if(k===cur)return;cur=k;seen[k]=1;var v=V[k];
 root.style.setProperty('--c',v.c);
 ring.style.transform='rotate('+(-k*360/N)+'deg)';
 nodes.forEach(function(n,j){n.setAttribute('class','node'+(j===k?' on':seen[j]?' seen':''));n.setAttribute('r',j===k?9:6)});
 btns.forEach(function(b,j){b.setAttribute('aria-selected',j===k);b.classList.toggle('seen',!!seen[j])});
 var ico=document.getElementById('ico');ico.innerHTML='<g class="icon pop" style="transform-origin:12px 12px">'+I[v.i]+'</g>';
 document.getElementById('ttl').textContent=v.n;
 var body=document.getElementById('body');body.innerHTML='';
 v.t.split(/(?<=\.)\s+/).forEach(function(s,j){var p=document.createElement('p');p.textContent=s;p.style.animationDelay=(.15+j*.35)+'s';body.appendChild(p)});
 document.getElementById('cnt').textContent=Object.keys(seen).length;
 deck.hidden=k!==N-1;if(k===N-1)gos(0);
}
document.addEventListener('keydown',function(e){if(!document.body.classList.contains('started'))return;if(e.key==='ArrowRight')pick(cur+1);if(e.key==='ArrowLeft')pick(cur-1)});
var IM={'a': 'images/portrait.jpg', 'b': 'images/zespol.jpg', 'c': 'images/schody.jpg', 'd': 'images/notatki.jpg', 'e': 'images/dlon.jpg'};
var SL=[
`<div><p class="k">Jedna z naszych kluczowych wartości</p><h3>Ciągle się doskonalimy</h3></div><div class="ph" style="background-image:url(${IM.a});background-position:center 30%"></div>`,
`<div class="solo-wrap"><p class="k">Co to oznacza?</p><h3>Szukamy lepszych rozwiązań i prosimy o feedback</h3>
<div class="it"><i>1</i><div><b>Brak lęku przed zmianą</b><span>Kwestionujemy rutynę. Nie robimy czegoś tylko dlatego, że ‚zawsze tak było’.</span></div></div>
<div class="it"><i>2</i><div><b>Opinia innych ludzi</b><span>Proszenie o feedback nie jest słabością – to najszybsza droga do rozwoju.</span></div></div>
<div class="it"><i>3</i><div><b>Małe kroki</b><span>Nie muszą to być rewolucje. Jeden mały krok dzisiaj sprawia, że jutro pracujemy sprawniej.</span></div></div></div>`,
`<div><p class="k">Lekcja, która zmieniła moje podejście</p><p>Plan wyglądał idealnie.</p><p>Rzeczywistość go zweryfikowała.</p><p>Zamiast brnąć w upór – zatrzymałem proces i zapytałem:</p><p class="q">„Mój plan się nie sprawdza. Co możemy zrobić lepiej?”</p><p><b>Efekt? Proces przyspieszył dwukrotnie.</b></p></div>`,
`<div><p class="k">Siła feedbacku</p><p class="q">Proszenie o opinię to najszybsza droga do rozwoju</p><p>Nie musimy wiedzieć wszystkiego. Wystarczy, że potrafimy zapytać: „Co mogę zrobić lepiej?”</p><p>Feedback od zespołu, klientów czy kolegów często pokazuje rzeczy, których sami nie widzimy.</p></div><div class="ph" style="background-image:url(${IM.b})"></div>`,
`<div><p class="k">Nawyk małych kroków</p><h3>1% każdego dnia</h3><p>Doskonalenie się nie wymaga wielkich rewolucji.</p><p>Często wystarczy jeden mały krok wykonany dzisiaj, aby jutro pracować sprawniej i z lepszą energią.</p><p>Małe, konsekwentne usprawnienia budują z czasem ogromną różnicę.</p></div><div class="ph" style="background-image:url(${IM.c})"></div>`,
`<div><p class="k">Trzy proste nawyki</p><h3>Jak wdrażać to każdego dnia</h3>
<div class="it"><i>1</i><div><b>Pytaj po zadaniu</b><span>„Co poszło dobrze, a co mogę poprawić?”</span></div></div>
<div class="it"><i>2</i><div><b>Traktuj błędy jako lekcje</b><span>Nie szukaj winnych – wyciągaj wnioski.</span></div></div>
<div class="it"><i>3</i><div><b>Rób jedno usprawnienie dziennie</b><span>Nawet najmniejsze – ale regularnie.</span></div></div></div><div class="ph" style="background-image:url(${IM.d})"></div>`,
`<div><h3>Bądźmy ciekawi. Pytajmy. Rozwijajmy się razem.</h3><p class="q">Jaki będzie Twój 1% od jutra?</p></div>`,
`<div><h3>Dziękuję za uwagę!</h3></div><div class="ph" style="background-image:url(${IM.e})"></div>`];
var dk=document.getElementById('dk'),dots=document.getElementById('dots'),deck=document.getElementById('deck'),si=0;
dk.innerHTML=SL.map(function(s,j){return '<div class="sl'+(s.indexOf('class="ph"')<0?' solo':'')+'">'+s+'</div>'}).join('');
var sls=dk.children;
dots.innerHTML=SL.map(function(_,j){return '<u data-j="'+j+'"></u>'}).join('');
function gos(j){si=Math.max(0,Math.min(SL.length-1,j));for(var a=0;a<sls.length;a++){sls[a].classList.toggle('on',a===si);dots.children[a].classList.toggle('on',a===si)}
 document.getElementById('pv').disabled=si===0;document.getElementById('nx').disabled=si===SL.length-1}
document.getElementById('pv').onclick=function(){gos(si-1)};
document.getElementById('nx').onclick=function(){gos(si+1)};
dots.onclick=function(e){if(e.target.dataset.j)gos(+e.target.dataset.j)};
var wr=document.getElementById('wr');
V.forEach(function(v,k){var a=k/N*2*Math.PI-Math.PI/2,c=document.createElementNS('http://www.w3.org/2000/svg','circle');
 c.setAttribute('cx',100+66*Math.cos(a));c.setAttribute('cy',100+66*Math.sin(a));c.setAttribute('r',8);c.setAttribute('fill',v.c);wr.appendChild(c)});
var ring0=document.createElementNS('http://www.w3.org/2000/svg','circle');ring0.setAttribute('cx',100);ring0.setAttribute('cy',100);ring0.setAttribute('r',66);ring0.setAttribute('fill','none');ring0.setAttribute('stroke','var(--line)');wr.insertBefore(ring0,wr.firstChild);
document.getElementById('go').onclick=function(){document.body.classList.add('started');pick(0)};
