(function(){
// [name, type] C = Community (topic groups), M = Mood (activity/meetup vibes)
var D=[["Game Night & Arcades 🕹️","M"],["Pride Pune 🏳️‍🌈","C"],["Career & Side Hustle 💼","C"],["Ask Women 💬","C"],["Trekking 🥾","M"],["Sports & Turf ⚽","M"],["Café Hopping 🍰","M"],["Sports Watch Party 🏀","M"],["Pet Walk 🐕","M"],["Photo Walk 📸","M"],["Arranged Marriage & Family 👨‍👩‍👧","C"],["My Poetry ✍️","C"],["Natak & Marathi Cinema 🎭","C"],["Spontaneous Plans ⚡","M"],["Clubbing 🎶","M"],["Fitness","C"],["Ask Men 💬","C"],["Mental Health Check-in 🌱","C"],["Just a Thought 💭","C"],["Explore the City 🗺️","M"],["Ghosted 👻","C"],["Confessions 🤫","C"],["Pune Introverts 🌿","C"],["Bike Ride 🚴","M"],["Today Was... 🌤️","C"],["Live Music 🎸","M"],["Chai Tapri 🍵","M"],["Gym Buddy 💪","M"],["Glow Up ✨","C"],["I Made This 🛠️","C"],["Unpopular Opinion 🔥","C"],["Missing Someone 🌙","C"],["Concerts & Festivals 🎟️","M"],["Marriage & Partners 💍","C"],["Pune Women Only 🌸","C"],["Marathi Mitra 💬","C"],["Late Night Thoughts 🌃","C"],["Blind Dates & Set-ups 🎯","M"],["Dating Advice 💬","C"],["Success Stories 💑","C"],["Profile Review 🔍","C"],["Serious About Love 💍","C"],["Study Together 📚","M"],["My Art 🎨","C"],["Grateful For 🙏","C"],["Friends to More 👫","C"],["Long Distance 🌍","C"],["My Photography 📷","C"],["Cooking Together 🍳","M"],["MPSC & UPSC Aspirants 📚","C"],["Currently... ⏳","C"],["Relationship Memes 😂","C"],["My Music 🎵","C"],["Deep Talk 🎧","M"],["Events & Meetups 📅","M"],["Situationships 😶‍🌫️","C"],["Volunteering 🤲","M"],["Am I Wrong? ⚖️","C"],["Late Night Drive 🌙","M"],["Money & Adulting 💸","C"],["New in Pune 🧳","C"],["Coffee ☕","M"],["Making Friends 🫶","C"],["Board Games 🎲","M"],["Text Check 📱","C"],["Dating After 30 🕰️","C"],["Book Club 📖","M"],["Yoga / Meditation 🧘","M"],["IT Crew: Hinjewadi & Kharadi 💻","C"],["Weekend Getaways 🚗","M"],["Real Talk 🎙️","C"],["House Party & Dinner 🍷","M"],["Daily Wins 🏆","C"],["Stand-up & Open Mic 🎙️","M"],["Dance & Garba 💃","M"],["Festivals & Celebrations 🎉","M"],["Interfaith & Inter-caste 🤝","C"],["Brain Dump 🌀","C"],["Running & Marathons 🏃","M"],["Night Out 🔥","M"],["Picnic 🧺","M"],["Karaoke Night 🎤","M"],["Rooftop Hangout 🌆","M"],["Video Games 🎮","M"],["Workshops & Classes 🎨","M"],["Food Run 🍜","M"],["Breakups & Healing 🩹","C"],["Movie Night 🎬","M"],["Pune Students 🎓","C"],["Dating App Stories 📲","C"],["Talking Stage 📱","C"]];
D.sort(function(a,b){return a[0].replace(/[^\w ]/g,'').localeCompare(b[0].replace(/[^\w ]/g,''))});
var q=document.getElementById('c-search'),list=document.getElementById('c-list'),cnt=document.getElementById('c-count'),empty=document.getElementById('c-empty'),chips=[].slice.call(document.querySelectorAll('.chip')),f='A';
function esc(s){return s.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function render(){
  var t=q.value.trim().toLowerCase();
  var r=D.filter(function(d){return(f==='A'||d[1]===f)&&(!t||d[0].toLowerCase().indexOf(t)>-1)});
  list.innerHTML=r.map(function(d){return '<li><span class="tag">'+(d[1]==='C'?'Community':'Mood')+'</span><strong>'+esc(d[0])+'</strong></li>'}).join('');
  cnt.textContent=r.length+' of '+D.length+' communities';
  empty.hidden=r.length>0;
}
q.addEventListener('input',render);
chips.forEach(function(c){c.addEventListener('click',function(){f=c.dataset.f;chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});render()})});
var p=new URLSearchParams(location.search).get('q');if(p)q.value=p;
render();
})();
