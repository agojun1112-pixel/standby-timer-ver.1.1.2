const clock = document.querySelector('.clock');
const numbers = [1,2,3,4,5,6,7,8,9,10,11,12];

numbers.forEach(num => {
  const el = document.createElement('div');
  el.classList.add('number');
  el.innerText = num;

  const angle = (num - 3) * (Math.PI * 2 / 12);  // 12時を上に
  const radius = clock.offsetWidth / 2 - 20;      // 時計半径から余白20px
  const x = clock.offsetWidth / 2 + radius * Math.cos(angle);
  const y = clock.offsetHeight / 2 + radius * Math.sin(angle);

  el.style.left = x + 'px';
  el.style.top = y + 'px';

  clock.appendChild(el);
});

function setTimer(){
  const input = document.getElementById("timerInput");
  const min = parseInt(input.value);

  if (!min || min <= 0) return;

  seconds = min * 60;
  countdown = true;
  render();

  // 保存
  localStorage.setItem("timerSeconds", seconds);
}
function startTimer(){
  if(timerId) return;

  timerId = setInterval(()=>{
    seconds--;
    render();

    localStorage.setItem("timerSeconds", seconds);

    if(seconds <= 0){
      stopTimer();
      seconds = 0;
      render();
    }
  },1000);
}

function stopTimer(){
  clearInterval(timerId);
  timerId = null;
}

function resetTimer(){
  stopTimer();
  seconds = 0;
  countdown = false;
  render();

  localStorage.removeItem("timerSeconds");
}
function changeBg(e){
  const file = e.target.files[0];
  if(!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    document.body.style.background =
      `url("${reader.result}") center/cover no-repeat`;

    // 保存
    localStorage.setItem("bgImage", reader.result);
  };
  reader.readAsDataURL(file);
}
// 保存データ復元
window.onload = () => {
  const savedTime = localStorage.getItem("timerSeconds");
  if(savedTime){
    seconds = parseInt(savedTime);
    countdown = true;
    render();
  }

  const bg = localStorage.getItem("bgImage");
  if(bg){
    document.body.style.background =
      `url("${bg}") center/cover no-repeat`;
  }
};
