function saveProgress(d){localStorage.setItem("progress",JSON.stringify(d))}
function loadProgress(){return JSON.parse(localStorage.getItem("progress"))}