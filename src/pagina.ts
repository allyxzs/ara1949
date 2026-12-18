// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Feijoada Gathering Planner · ara1949</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 520px at 88% -10%,#f8717133,transparent),radial-gradient(700px 420px at -10% 90%,#fbbf2422,transparent),#0b0f17;color:#e8edf5;min-height:100vh}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}h1{font-size:clamp(25px,4.2vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#f87171}.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px);max-width:720px}.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}.langs button.on{background:#f87171;color:#0b0f17}main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}.card{background:linear-gradient(160deg,#16202fee,#101826ee);border:1px solid #26344c;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#f87171;font-weight:800;margin:8px 0 0;font-size:17px}.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.05em}input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}input[type=checkbox]{width:26px;height:26px;accent-color:#f87171}.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}button.go{background:#f87171;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}button.ghost{background:transparent;color:#f87171;border:1.5px solid #f87171;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}.note{margin-top:16px;background:#f8717114;border:1px solid #f8717155;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px;overflow-wrap:anywhere}.stat b{display:block;font-size:23px;color:#f87171}.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.05em;font-weight:700}.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}.wrap{display:grid;grid-template-columns:1fr;gap:0}.hero{border-radius:50% 50% 26px 26px/90px 90px 26px 26px;text-align:center;padding-bottom:34px}.formcard{margin:-26px 28px 0;position:relative;z-index:2;border-radius:28px}@media(max-width:640px){.formcard{margin:-18px 4px 0}}
</style></head><body>
<header><div><h1><span class="num">ara1949</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 340 230" width="340" height="230" role="img" aria-label="black bean pot"><path d="M128 34 q10-18 0-28 M172 38 q12-20 0-32 M216 34 q10-18 0-28" stroke="#f87171" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cx="172" cy="62" rx="112" ry="22" fill="#120d0d" stroke="#f87171" stroke-width="4"/><g fill="#f87171"><ellipse cx="116" cy="60" rx="13" ry="8"/><ellipse cx="152" cy="54" rx="13" ry="8"/><ellipse cx="188" cy="60" rx="13" ry="8"/><ellipse cx="224" cy="54" rx="13" ry="8"/></g><path d="M64 62 h216 l-18 104 q-4 26-34 26 h-112 q-30 0-34-26z" fill="#160f0f" stroke="#f87171" stroke-width="4"/><path d="M60 92 q-34 8-26 34 M284 92 q34 8 26 34" stroke="#fbbf24" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="132" cy="128" r="8" fill="#fbbf24"/><circle cx="172" cy="142" r="8" fill="#f87171"/><circle cx="212" cy="128" r="8" fill="#fbbf24"/><path d="M110 208 h124" stroke="#fbbf24" stroke-width="7" stroke-linecap="round"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card formcard"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px;border-radius:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Feijoada Gathering Planner", "subtitle": "Black beans, sides and a gathering timeline around one big pot.", "hero": "One black-bean pot, everyone around", "run": "Plan the gathering", "result": "Gathering plan", "note": "Feijoada is a gathering, not a rush: soak beans and desalt meats the day before, and let the pot rest before serving.", "demo": "Load demo", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_guests": "Guests", "f_appetite": "Appetite", "f_include_offal": "Include offal (pé, orelha)", "opt_light": "Light", "opt_regular": "Regular", "opt_hearty": "Hearty", "r_guests": "Guests", "r_appetite": "Appetite", "r_beans_dry_kg": "Dry black beans (kg)", "r_meats_kg": "Meats (kg)", "r_sides": "Sides", "r_pot_l": "Pot size (L)", "r_timeline": "Timeline", "r_warnings": "Warnings", "w_soak_beans": "Soak beans 12h and discard the soaking water.", "w_desalt_meats": "Desalt charque and salted meats with water changes the day before.", "w_offal_optional": "Offal is traditional but optional; cook it longer and serve separately if guests prefer.", "w_big_gathering": "Big gathering: two pots cook more evenly than one giant pot."}, "pt": {"title": "Feijoada Gathering Planner", "subtitle": "Feijão preto, acompanhamentos e cronograma de encontro em volta de uma panela grande.", "hero": "Uma panela de feijão preto, todo mundo em volta", "run": "Planejar o encontro", "result": "Plano do encontro", "note": "Feijoada é encontro, não pressa: deixe o feijão de molho e dessalgue as carnes na véspera, e deixe a panela descansar antes de servir.", "demo": "Carregar demo", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_guests": "Convidados", "f_appetite": "Apetite", "f_include_offal": "Incluir pé e orelha", "opt_light": "Leve", "opt_regular": "Regular", "opt_hearty": "Farto", "r_guests": "Convidados", "r_appetite": "Apetite", "r_beans_dry_kg": "Feijão preto seco (kg)", "r_meats_kg": "Carnes (kg)", "r_sides": "Acompanhamentos", "r_pot_l": "Panela (L)", "r_timeline": "Cronograma", "r_warnings": "Alertas", "w_soak_beans": "Deixe o feijão de molho 12h e descarte a água do molho.", "w_desalt_meats": "Dessalgue charque e carnes salgadas trocando a água na véspera.", "w_offal_optional": "Pé e orelha são tradicionais mas opcionais; cozinhe mais e sirva à parte se preferirem.", "w_big_gathering": "Encontro grande: duas panelas cozinham melhor que uma gigante."}, "es": {"title": "Feijoada Gathering Planner", "subtitle": "Frijoles negros, acompañamientos y cronograma de reunión alrededor de una olla grande.", "hero": "Una olla de frijoles negros, todos alrededor", "run": "Planear la reunión", "result": "Plan de la reunión", "note": "La feijoada es reunión, no prisa: remoja los frijoles y desala las carnes la víspera, y deja reposar la olla antes de servir.", "demo": "Cargar demo", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_guests": "Invitados", "f_appetite": "Apetito", "f_include_offal": "Incluir pie y oreja", "opt_light": "Ligero", "opt_regular": "Regular", "opt_hearty": "Abundante", "r_guests": "Invitados", "r_appetite": "Apetito", "r_beans_dry_kg": "Frijoles negros secos (kg)", "r_meats_kg": "Carnes (kg)", "r_sides": "Acompañamientos", "r_pot_l": "Olla (L)", "r_timeline": "Cronograma", "r_warnings": "Avisos", "w_soak_beans": "Remoja los frijoles 12h y descarta el agua del remojo.", "w_desalt_meats": "Desala charque y carnes saladas cambiando el agua la víspera.", "w_offal_optional": "Pie y oreja son tradicionales pero opcionales; cocina más y sirve aparte si prefieren.", "w_big_gathering": "Reunión grande: dos ollas cocinan mejor que una gigante."}};
var FIELDS=[{"id": "guests", "type": "number", "options": null, "default": 10}, {"id": "appetite", "type": "select", "options": ["light", "regular", "hearty"], "default": "hearty"}, {"id": "include_offal", "type": "checkbox", "options": null, "default": false}];
var lang=localStorage.getItem("ara1949-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
      inp.value=fd.default;
    }else if(fd.type==="checkbox"){inp=document.createElement("input");inp.type="checkbox";inp.checked=!!fd.default;
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";inp.value=fd.default;}
    inp.id="in-"+fd.id;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);
    if(el)vals[fd.id]=fd.type==="checkbox"?el.checked:el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined){var el=document.getElementById("in-"+fd.id);
    if(fd.type==="checkbox")el.checked=vals[fd.id];else el.value=vals[fd.id];}});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){
    if(x&&typeof x==="object")return Object.keys(x).map(function(k){return k.replace(/_/g," ")+": "+x[k];}).join(", ");
    return t("w_"+x)!==("w_"+x)?t("w_"+x):String(x).replace(/_/g," ");}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);
    p[fd.id]=fd.type==="select"?el.value:(fd.type==="checkbox"?el.checked:Number(el.value));});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1949-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
