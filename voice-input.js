let recognition;
function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window)) {
    alert('浏览器不支持语音输入');
    return;
  }
  recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US';
  recognition.onresult = e => {
    document.getElementById('text').value = e.results[0][0].transcript;
  };
  recognition.start();
}