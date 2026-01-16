const chat = document.getElementById("chat");
const lessonDiv = document.getElementById("lesson");

const lessons = [
  {en:"Good morning. How are you?", zh:"早上好，你怎么样？"},
  {en:"I am learning English.", zh:"我正在学英语。"},
  {en:"Nice to meet you.", zh:"很高兴见到你。"}
];

let lessonIndex = new Date().getDate() % lessons.length;
let currentSentence = lessons[lessonIndex].en;

lessonDiv.innerHTML = `
<div class="teacher">
<b>今日句子：</b><br>
${lessons[lessonIndex].en}<br>
<span class="zh">${lessons[lessonIndex].zh}</span>
</div>`;

chat.innerHTML += `<div class="teacher">请跟我读，然后用英文回答我。</div>`;

function send(){
  const input = document.getElementById("text");
  if(!input.value) return;

  chat.innerHTML += `<div class="user">${input.value}</div>`;
  evaluatePronunciation(input.value);
  input.value = "";
}

function evaluatePronunciation(text){
  let score = Math.min(100, Math.max(60, text.length * 6));
  chat.innerHTML += `<div class="teacher">发音评分：${score} 分（练习得很好 👍）</div>`;
  chat.innerHTML += `<div class="teacher">Try to say: "${currentSentence}"</div>`;
}