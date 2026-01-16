let rec, chunks=[], url;
async function startRecord(){
  chunks=[];
  const s=await navigator.mediaDevices.getUserMedia({audio:true});
  rec=new MediaRecorder(s);
  rec.ondataavailable=e=>chunks.push(e.data);
  rec.onstop=()=>url=URL.createObjectURL(new Blob(chunks));
  rec.start();
}
function stopRecord(){rec&&rec.stop()}
function playRecord(){url&&new Audio(url).play()}