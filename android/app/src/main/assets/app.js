let left=1500,iv=null;const t=document.getElementById("timer"),s=document.getElementById("status");
const render=()=>{const m=String(Math.floor(left/60)).padStart(2,"0"),sec=String(left%60).padStart(2,"0");t.textContent=`${m}:${sec}`;localStorage.setItem("timer_left",left);};
const saved=localStorage.getItem("timer_left");if(saved&&!isNaN(+saved))left=+saved;render();
document.getElementById("startBtn").onclick=()=>{if(iv)return;s.textContent="Running";iv=setInterval(()=>{if(left>0){left--;render();}else{clearInterval(iv);iv=null;s.textContent="Done";}},1000);};
document.getElementById("pauseBtn").onclick=()=>{clearInterval(iv);iv=null;s.textContent="Paused";};
document.getElementById("resetBtn").onclick=()=>{clearInterval(iv);iv=null;left=1500;s.textContent="Ready";render();};
