// =====================================
// BOBAAWORKSPACE - JAVASCRIPT
// =====================================

const desk = document.getElementById("desk");
const paper = document.getElementById("paper");
const inside = document.getElementById("inside");

const enter = document.getElementById("enter");
const back = document.getElementById("back");
const replay = document.getElementById("replay");
const motion = document.getElementById("motion");

const background = document.getElementById(
    "code-background"
);

// =====================================
// FLOATING PROGRAMMING CODE
// =====================================

const snippets = [
    "<html>",
    "</body>",
    "<div>",
    "const ideas = [];",
    "function create() {}",
    "console.log('Hello!');",
    "display: flex;",
    "border-radius: 12px;",
    "let creativity = Infinity;",
    "return inspiration;",
    "background: #fffdf5;",
    "document.createElement();",
    "git commit -m 'New idea'",
    "while (learning) {}",
    "animation: float 5s;"
];

const colors = [
    "#536982",
    "#806a9f",
    "#597d68",
    "#a1667c",
    "#b08d43"
];

function createBackground() {

    background.replaceChildren();

    for (let i = 0; i < 25; i++) {

        const fragment = document.createElement("span");

        fragment.className = "code-fragment";

        fragment.textContent = snippets[
            Math.floor(Math.random() * snippets.length)
        ];

        fragment.style.color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        fragment.style.left =
            Math.random() * 90 + "%";

        fragment.style.top =
            Math.random() * 100 + "%";

        fragment.style.fontSize =
            12 + Math.random() * 7 + "px";

        fragment.style.animationDelay =
            -Math.random() * 20 + "s";

        fragment.style.animationDuration =
            15 + Math.random() * 15 + "s";

        background.appendChild(fragment);
    }
}

createBackground();

// =====================================
// ACCESSIBILITY - REDUCED MOTION
// =====================================

let reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function updateMotion() {

    document.body.classList.toggle(
        "still",
        reducedMotion
    );

    motion.textContent = reducedMotion
        ? "Enable Motion"
        : "Reduce Motion";

    motion.setAttribute(
        "aria-pressed",
        String(reducedMotion)
    );
}

updateMotion();

motion.addEventListener("click", () => {

    reducedMotion = !reducedMotion;

    updateMotion();

});

// =====================================
// ENTER WORKSPACE
// =====================================

enter.addEventListener("click", () => {

    paper.hidden = true;
    inside.hidden = false;

    document.getElementById("nav").querySelector("button").focus();

});

// =====================================
// RETURN TO MAIN LOBBY
// =====================================

back.addEventListener("click", () => {

    inside.hidden = true;
    paper.hidden = false;

    enter.focus();

});

// =====================================
// REPLAY OPENING ANIMATION
// =====================================

replay.addEventListener("click", () => {

    inside.hidden = true;
    paper.hidden = false;

    updateMotion();

    const elements = [
        paper,
        ...paper.querySelectorAll("*")
    ];

    elements.forEach(element => {
        element.style.animation = "none";
    });

    // Force browser to reset animations
    void paper.offsetWidth;

    elements.forEach(element => {
        element.style.animation = "";
    });

    createBackground();

});

// =====================================
// INITIALIZATION
// =====================================

console.log("BobaaWorkspace initialized!");
console.log("Think it. Sketch it. Code it.");
// Curiosity notebook: offline progress, facts, quizzes and games.
const $=id=>document.getElementById(id);
const page=$('page'), nav=$('nav');
let save={balance:0,earned:[],owned:['classic'],theme:'classic',clicks:0,seen:[],wins:0};
try{const old=JSON.parse(localStorage.getItem('bobaa-v03'));if(old&&Array.isArray(old.earned)&&Array.isArray(old.owned)&&Array.isArray(old.seen)&&Number.isFinite(old.balance))save={...save,...old};}catch{}
function persist(){try{localStorage.setItem('bobaa-v03',JSON.stringify(save));}catch{} $('wallet').textContent=`🧋 ${save.balance.toLocaleString()} Bobaa`;}
function award(n,id){if(id&&save.earned.includes(id))return 0;if(id)save.earned.push(id);save.balance+=n;persist();return n;}
function notice(s){$('notice').textContent=s;}
function theme(){document.body.classList.remove('dark','lavender','ocean');save.theme='classic';persist();}
const facts={Space:['Venus rotates once in about 243 Earth days, longer than its year of about 225 days.','The Sun is a star.','Jupiter is the largest planet in our solar system.','Mercury has the shortest orbital period of the planets.','The Moon has about one-sixth of Earth’s surface gravity.','Sunlight reaches Earth in about eight minutes and twenty seconds.','Saturn’s rings are mostly ice particles.','Mars has two moons, Phobos and Deimos.','Neptune is farther from the Sun than Uranus.','Earth rotates from west to east.'],Animals:['Octopuses have three hearts.','Dolphins are mammals.','Butterflies have taste receptors on their feet.','Bats are the only mammals capable of sustained powered flight.','Penguins are birds.','Spiders have eight legs.','Insects have six legs.','Whales breathe air.','A group of lions is called a pride.','Sharks have skeletons made largely of cartilage.'],Science:['Sound cannot travel through a perfect vacuum.','Diamond and graphite are forms of carbon.','Water expands when it freezes under ordinary conditions.','Light travels more slowly in water than in a vacuum.','Earth’s atmosphere is mostly nitrogen.','A magnet has a north and south pole.','Plants use photosynthesis to make sugars.','The human heart has four chambers.','Bamboo is a grass.','Bananas are botanical berries.','Antarctica is the largest desert on Earth.','The chemical symbol for gold is Au.','Pure water freezes at 0°C at standard atmospheric pressure.','The SI unit of force is the newton.','A rainbow is produced by refraction, reflection and dispersion of light in water droplets.'],Technology:['The first public website appeared in 1991.','A byte normally contains eight bits.','HTML describes the structure of a webpage.','CSS controls the presentation of a webpage.','JavaScript can respond to user interactions.','Binary notation uses two digits.','A pixel is a picture element.','Git tracks changes to files.','An algorithm is a sequence of steps for solving a problem.','SVG graphics use vector shapes.'],Math:['Zero is an even number.','There are infinitely many primes.','A hexagon has nine diagonals.','The angles of a Euclidean triangle sum to 180 degrees.','A square has four lines of reflection symmetry.','Two is the only even prime.','A circle has infinitely many lines of symmetry.','A cube has twelve edges.','The decimal 0.5 equals one half.','The sum of the first ten positive integers is 55.']};
// Calculated mathematical discoveries: all values are exact.
for(let n=3;n<=100;n++){facts.Math.push(`A regular ${n}-sided polygon has each interior angle equal to 180 − 360/${n} degrees.`.replace('approximately',''));
 facts.Math.push(`A ${n}-sided polygon has ${n*(n-3)/2} diagonals.`);}
for(let n=2;n<=251;n++)facts.Math.push(`The sum of the first ${n} positive integers is ${n*(n+1)/2}.`);
const allFacts=Object.entries(facts).flatMap(([category,items])=>items.map(text=>({category,text})));let category='All',currentFact=allFacts[0];
function factPool(){return category==='All'?allFacts:allFacts.filter(f=>f.category===category);}
function nextFact(){let p=factPool().filter(f=>f.text!==currentFact.text);let unseen=p.filter(f=>!save.seen.includes(f.text));if(unseen.length)p=unseen;if(p.length)currentFact=p[Math.floor(Math.random()*p.length)];if(!save.seen.includes(currentFact.text))save.seen.push(currentFact.text);persist();render();}
const subjects=['Mixed','Math','Science','English','History','Geography','Technology'];
// Curated subject starters; grade-specific math is generated below.
const curated={Science:[['What gas do humans need for cellular respiration?','Oxygen','Nitrogen','Helium','Neon'],['Which planet is largest?','Jupiter','Earth','Mars','Mercury'],['What is H₂O?','Water','Oxygen','Salt','Carbon dioxide'],['Which organ pumps blood?','Heart','Lungs','Brain','Stomach'],['Which force attracts masses?','Gravity','Friction','Buoyancy','Tension']],English:[['Which word is a noun?','Notebook','Quickly','Run','Blue'],['Which word is a synonym of happy?','Joyful','Angry','Tired','Sad'],['Which is a past-tense verb?','Walked','Walking','Walks','Walk'],['Which punctuation ends a direct question?','Question mark','Comma','Colon','Apostrophe'],['Which word is an antonym of ancient?','Modern','Old','Historic','Early']],History:[['Which civilization built the pyramids at Giza?','Ancient Egyptians','Romans','Incas','Vikings'],['In which year was the US Declaration of Independence adopted?','1776','1789','1812','1865'],['Which civilization used cuneiform in ancient Mesopotamia?','Sumerians','Aztecs','Vikings','Incas'],['Who was the first US president?','George Washington','John Adams','Thomas Jefferson','James Madison'],['Which invention helped spread printed books in Europe in the 15th century?','Movable-type printing press','Telephone','Radio','Steam locomotive']],Geography:[['Which is the largest ocean?','Pacific','Atlantic','Indian','Arctic'],['Which continent is Brazil in?','South America','Europe','Asia','Africa'],['What is the capital of Japan?','Tokyo','Seoul','Beijing','Bangkok'],['Which continent contains the Sahara Desert?','Africa','Europe','Australia','South America'],['Which country is directly north of the contiguous United States?','Canada','Mexico','Brazil','France']],Technology:[['Which language styles a webpage?','CSS','HTML','SQL','Python'],['How many bits are in a standard byte?','8','4','10','16'],['Which tool tracks source code versions?','Git','Paint','Calculator','Clock'],['Which tag represents a top-level HTML heading?','<h1>','<p>','<img>','<footer>'],['Which JavaScript keyword declares a block-scoped variable that can be reassigned?','let','const','return','break']]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function math(g,i){let a=i+2,b=i%9+2,q,v;switch(g){case 1:q=`${Math.floor(i/10)} + ${i%10} = ?`;v=Math.floor(i/10)+i%10;break;case 2:q=`${a+10} − ${b} = ?`;v=a+10-b;break;case 3:q=`${a} × ${b} = ?`;v=a*b;break;case 4:q=`${a*b} ÷ ${b} = ?`;v=a;break;case 5:q=`25% of ${4*a} = ?`;v=a;break;case 6:q=`${a}/12 + ${b}/12 has what numerator when written over 12?`;v=a+b;break;case 7:q=`Solve ${b}x + 3 = ${a*b+3}.`;v=a;break;case 8:q=`Find the slope from (0, 0) to (2, ${2*a}).`;v=a;break;case 9:q=`If x = ${a}, evaluate x² − 4.`;v=a*a-4;break;case 10:q=`Find the positive solution of x² = ${a*a}.`;v=a;break;case 11:q=`Find the sum of the first ${a} positive integers.`;v=a*(a+1)/2;break;default:q=`At x = 2, what is the derivative of ${a}x²?`;v=4*a;}return {id:`m-${g}-${i}`,q,correct:String(v),opts:shuffle([v,v+1,v+2,v-1].map(String))};}
function makeQuiz(g,sub){let m=Array.from({length:100},(_,i)=>math(g,i));let extra=Object.entries(curated).flatMap(([s,rows])=>rows.map((r,i)=>({subject:s,id:`${s}-${i}`,q:r[0],correct:r[1],opts:shuffle(r.slice(1))})));return sub==='Math'?m:sub==='Mixed'?shuffle([...m,...extra]):shuffle(extra.filter(x=>x.subject===sub));}
let tab='Discover',grade=0,subject='Mixed',questions=[],qi=0,selected=null,score=0,finished=false,quizReward=0;
function startQuiz(g,s){grade=g;subject=s;questions=makeQuiz(g,s);qi=0;selected=null;score=0;finished=false;quizReward=0;render();}
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabs=['Discover','Quiz','Arcade','Science Lab','Shop','Drawing','Extras'];
function button(label,id){return `<button id="${id}">${label}</button>`;}
function bind(id,fn){$(id).onclick=fn;}
function render(){nav.replaceChildren();tabs.forEach(t=>{let b=document.createElement('button');b.textContent=t;if(tab===t)b.setAttribute('aria-current','page');b.onclick=()=>{tab=t;notice('');render();};nav.append(b);});page.innerHTML=`<h3 class="pageTitle">${tab} </h3>`;const put=s=>page.insertAdjacentHTML('beforeend',s);
if(tab==='Discover'){put(`<label for="category">Explore a topic</label><select id="category">${['All',...Object.keys(facts)].map(c=>`<option ${category===c?'selected':''}>${c}</option>`).join('')}</select><article class="tile"><small>${currentFact.category.toUpperCase()} / DID YOU KNOW?</small><h3>${escapeHTML(currentFact.text)}</h3></article><div class="actions">${button('Surprise me! ↻','nextFact')}${button('Fact of the day','daily')}</div>`);$('category').onchange=e=>{category=e.target.value;nextFact();};bind('nextFact',nextFact);bind('daily',()=>{currentFact=allFacts[Math.floor(Date.now()/86400000)%allFacts.length];category='All';render();});}
if(tab==='Quiz'){if(!grade){put(`<article class="tile"><h3>Choose your challenge</h3><label for="gradeChoice">Grade</label><select id="gradeChoice">${Array.from({length:12},(_,i)=>`<option value="${i+1}">Grade ${i+1}</option>`).join('')}</select><label for="subjectChoice">Subject</label><select id="subjectChoice">${subjects.map(s=>`<option>${s}</option>`).join('')}</select><div class="actions">${button('Start quiz →','startQuiz')}</div></article>`);bind('startQuiz',()=>startQuiz(Number($('gradeChoice').value),$('subjectChoice').value));}else{put(`<div class="actions"><strong>Grade ${grade} · ${subject}</strong>${button('Change grade / subject','changeGrade')}</div>`);bind('changeGrade',()=>{grade=0;render();});if(finished){put(`<article class="tile"><h3>Notebook complete!</h3><p>${score} / ${questions.length} correct · ${quizReward} Bobaa earned</p>${button('Practice again','restartQuiz')}</article>`);bind('restartQuiz',()=>startQuiz(grade,subject));}else{let x=questions[qi];put(`<article class="tile"><small>QUESTION ${qi+1} / ${questions.length}</small><h3>${escapeHTML(x.q)}</h3></article><div class="options" id="opts"></div><p id="feedback" role="status"></p><button id="continue" ${selected===null?'hidden':''}>${qi===questions.length-1?'View results':'Continue →'}</button>`);x.opts.forEach(o=>{let b=document.createElement('button');b.textContent=o;b.disabled=selected!==null;if(selected!==null&&o===x.correct)b.classList.add('correct');else if(selected===o)b.classList.add('wrong');b.onclick=()=>{if(selected!==null)return;selected=o;if(o===x.correct){score++;quizReward+=award(grade*5,x.id);}render();};$('opts').append(b);});if(selected!==null)$('feedback').textContent=selected===x.correct?'Correct! Bobaa is awarded for your first correct answer to each question.':`Answer: ${x.correct}. Keep exploring!`;bind('continue',()=>{if(selected===null)return;if(++qi===questions.length)finished=true;selected=null;render();});}}}
if(tab==='Arcade'){put(`<div class="tiles"><article class="tile"><h3>Boba clicker</h3><button class="cup" id="cup" aria-label="Collect one Bobaa">🧋</button><p id="clickCount">${save.clicks} clicks</p></article><article class="tile"><h3>Memory match</h3><p>Find four matching pairs.</p>${button('Play memory','memoryStart')}</article><article class="tile"><h3>Tic-tac-toe</h3><p>Two players, one screen.</p>${button('Play','tttStart')}</article></div><div id="game"></div>`);bind('cup',()=>{save.clicks++;award(1);$('clickCount').textContent=`${save.clicks} clicks`;});bind('memoryStart',memoryGame);bind('tttStart',ticTacToe);}
if(tab==='Science Lab'){put(`<article class="tile"><h3>Orbit explorer</h3><p>A simplified illustration of a planet orbiting a star, not to scale.</p><div class="orbit"><div class="sun"></div><div id="planet" class="planet"></div></div><label for="orbitSpeed">Orbital animation speed</label><input id="orbitSpeed" type="range" min="1" max="10" value="4"><p>Higher speed means a shorter illustrated orbital period.</p></article><article class="tile"><h3>Gravity calculator</h3><label for="mass">Mass in kilograms</label><input id="mass" type="number" min="0" value="10"><label for="world">Location</label><select id="world"><option value="9.81">Earth</option><option value="1.62">Moon</option><option value="3.71">Mars</option></select><p id="weight"></p></article>`);$('orbitSpeed').oninput=e=>$('planet').style.animationDuration=`${12-Number(e.target.value)}s`;let calc=()=>{$('weight').textContent=`Approximate weight: ${(Math.max(0,Number($('mass').value))*Number($('world').value)).toFixed(2)} N`;};$('mass').oninput=calc;$('world').onchange=calc;calc();}
if(tab==='Shop'){const goods=[['bookmark','Paper bookmark',50,'▤'],['paperclip','Notebook paperclip',75,'♧'],['pencil','Golden pencil',100,'✎'],['badge','Curiosity badge',150,'✓']];put('<p>Collect fictional notebook accessories. Your website colors stay the same.</p><div class="tiles" id="goods"></div>');goods.forEach(([id,name,cost,symbol])=>{const box=document.createElement('article');box.className='tile';const art=document.createElement('div');art.className='shopArt';art.textContent=symbol;const h=document.createElement('h3');h.textContent=name;const b=document.createElement('button');b.textContent=save.owned.includes(id)?'Collected':`Buy · ${cost} Bobaa`;b.disabled=save.owned.includes(id);b.onclick=()=>{if(save.owned.includes(id))return;if(save.balance<cost){notice('Not enough Bobaa yet.');return;}save.balance-=cost;save.owned.push(id);persist();render();notice('Accessory added to your collection!');};box.append(art,h,b);$('goods').append(box);});}
if(tab==='Drawing'){put(`<p>Sketch your own ideas on digital paper.</p><label for="ink">Ink color</label><select id="ink"><option value="#344d45">Green</option><option value="#293d4b">Ink</option><option value="#b65555">Red</option><option value="#527dba">Blue</option><option value="#795e9d">Purple</option></select><canvas id="canvas" width="700" height="320" aria-label="Drawing canvas"></canvas><div class="actions">${button('Clear drawing','clearCanvas')}${button('Save image','saveCanvas')}</div>`);let c=$('canvas'),ctx=c.getContext('2d'),drawing=false;function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];}c.onpointerdown=e=>{drawing=true;c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e));};c.onpointermove=e=>{if(drawing){ctx.strokeStyle=$('ink').value;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineTo(...point(e));ctx.stroke();}};c.onpointerup=c.onpointercancel=()=>{drawing=false;};bind('clearCanvas',()=>ctx.clearRect(0,0,c.width,c.height));bind('saveCanvas',()=>{let a=document.createElement('a');a.download='bobaa-sketch.png';a.href=c.toDataURL();a.click();});}
if(tab==='Extras'){put(`<div class="tiles"><article class="tile"><h3>Achievements</h3><p>${save.clicks>=1?'✓':'○'} First sip</p><p>${save.clicks>=25?'✓':'○'} Collector</p><p>${save.earned.some(x=>x.startsWith('m-'))?'✓':'○'} Math explorer</p><p>${save.wins>=1?'✓':'○'} Memory master</p></article><article class="tile"><h3>Joke notebook</h3><p id="joke">Why did the computer get cold? It left its Windows open!</p>${button('Another joke','jokeBtn')}</article><article class="tile"><h3>Secret doodle</h3><p>Tap the star.</p>${button('☆','secret')}</article></div>`);let jokes=['Why was the math book sad? It had too many problems.','Why do programmers prefer dark mode? Because light attracts bugs.','What did one wall say to another? Meet you at the corner.'];let ji=0;bind('jokeBtn',()=>{$('joke').textContent=jokes[ji++%jokes.length];});bind('secret',()=>notice(award(25,'secret-star')?'Secret discovered! +25 Bobaa':'You found this secret already!'));}
}
let gameToken=0;
function memoryGame(){let token=++gameToken,deck=shuffle(['★','☀','☁','♡','★','☀','☁','♡']),matched=[],open=[],busy=false;let game=$('game');game.innerHTML='<h3>Memory match</h3><div class="memory"></div>';let grid=game.querySelector('.memory');deck.forEach((symbol,i)=>{let b=document.createElement('button');b.textContent='?';b.setAttribute('aria-label',`Card ${i+1}`);b.onclick=()=>{if(busy||matched.includes(i)||open.includes(i))return;open.push(i);b.textContent=symbol;if(open.length===2){let [a,z]=open;if(deck[a]===deck[z]){matched.push(a,z);open=[];if(matched.length===deck.length){save.wins++;award(40);notice('All pairs found! +40 Bobaa');}}else{busy=true;setTimeout(()=>{if(token!==gameToken||!game.isConnected)return;grid.children[a].textContent=grid.children[z].textContent='?';open=[];busy=false;},700);}}};grid.append(b);});}
function ticTacToe(){++gameToken;let board=Array(9).fill(''),turn='X',over=false;let game=$('game');game.innerHTML='<h3>Two-player tic-tac-toe</h3><p id="turn">X’s turn</p><div class="board"></div>';let grid=game.querySelector('.board');for(let i=0;i<9;i++){let b=document.createElement('button');b.setAttribute('aria-label',`Square ${i+1}`);b.onclick=()=>{if(over||board[i])return;board[i]=turn;b.textContent=turn;let won=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(r=>r.every(j=>board[j]===turn));if(won||board.every(Boolean)){over=true;$('turn').textContent=won?`${turn} wins!`:'Draw!';}else{turn=turn==='X'?'O':'X';$('turn').textContent=`${turn}’s turn`;}};grid.append(b);}}
// Preserve user's selected motion preference on replay; allow deliberate opt-in.
motion.addEventListener('click',()=>document.body.classList.toggle('motion-opt-in',!reducedMotion));