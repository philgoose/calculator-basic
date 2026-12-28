(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const opSymbol = { "/": "÷", "*": "×", "-": "−", "+": "+" };
  const opMap = { "÷": "/", "×": "*", "−": "-" };
  let display = "0", stored = null, op = null, fresh = true, last = null, rows = [];
  const format = n => Number.isFinite(n) ? String(Number(n.toPrecision(12))) : "오류";
  function view() {
    $("display").textContent = display;
    $("expression").textContent = stored !== null && op ? format(stored) + " " + opSymbol[op] : "";
    $("history-list").replaceChildren(...rows.map(row => {
      const li=document.createElement("li"); li.textContent=row;return li;
    }));
    $("history-empty").hidden = rows.length > 0;
  }
  function reset() { display="0";stored=null;op=null;fresh=true;last=null; }
  function digit(d) {
    if(display==="오류")reset();
    if(fresh || display==="0"){display=d;fresh=false;}
    else if(display.replace(/[.-]/g,"").length<14)display+=d;
  }
  function decimal(){if(display==="오류")reset(); if(fresh){display="0.";fresh=false;}else if(!display.includes(".")) display+=".";}
  function calculate(a,b,k){
    if(k==="+")return a+b;
    if(k==="-")return a-b;
    if(k==="*")return a*b;
    if(k==="/")return b===0?NaN:a/b;
    return NaN;
  }
  function finish(a,b,k){
    display=format(calculate(a,b,k));
    rows.unshift(format(a)+" "+opSymbol[k]+" "+format(b)+" = "+display);
    rows=rows.slice(0,20);
    if(display==="오류"){stored=null;op=null;last=null;fresh=true;return false;}
    return true;
  }
  function operator(k){
    if(display==="오류")return;
    k=opMap[k]||k;
    if(op&&!fresh){if(!finish(stored,Number(display),op))return;}
    stored=Number(display);op=k;fresh=true;last=null;
  }
  function eq(){
    if(display==="오류")return;
    if(op){
      let b=Number(display), k=op, a=stored;
      stored=null;op=null;
      if(finish(a,b,k)){last={b,k};fresh=true;}
    }else if(last&&fresh){
      finish(Number(display),last.b,last.k);
    }
  }
  function action(a){
    if(a==="clear")reset();
    else if(a==="decimal")decimal();
    else if(a==="equals")eq();
    else if(a==="sign"&&display!=="오류"&&Number(display)!==0){display=display.startsWith("-")?display.slice(1):"-"+display;fresh=false;}
    else if(a==="percent"&&display!=="오류"){display=format(Number(display)/100);fresh=false;}
    else if(a==="backspace"){if(display==="오류")reset();else if(!fresh){display=display.slice(0,-1);if(!display||display==="-")display="0";}}
  }
  $("keys").addEventListener("click",e=>{
    const b=e.target.closest("button[data-digit],button[data-op],button[data-action]");if(!b)return;
    if(b.dataset.digit!==undefined)digit(b.dataset.digit);
    else if(b.dataset.op)operator(b.dataset.op);
    else action(b.dataset.action);
    view();
  });
  document.addEventListener("keydown",e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches("input,textarea,select"))return;
    const key=e.key, a={".":"decimal","Enter":"equals","=":"equals","Escape":"clear","Backspace":"backspace","%":"percent"}[key];
    if(/^\d$/.test(key))digit(key);else if(key in opSymbol)operator(key);else if(a)action(a);else return;
    e.preventDefault();view();
  });
  $("clear-history").addEventListener("click",()=>{rows=[];view();});
  $("copy-result").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(display);$("status").textContent="결과를 복사했습니다.";}
    catch{const t=document.createElement("textarea");t.value=display;document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();$("status").textContent=ok?"결과를 복사했습니다.":"결과를 선택하여 직접 복사해 주세요.";}
  });
  view();
})();
