// Edit these values to personalize the invitation.
const invitation={groom:"Irfan Ali",bride:"Ashiq Ali",date:"Wednesday, 23 December 2026",time:"7:00 PM – 10:00 PM",venue:"Aanchal Lawn 1-B",venueAddress:"Baba Morr, North Karachi",mapUrl:"https://www.google.com/maps/search/?api=1&query=Aanchal+Lawn+1-B%2C+Baba+Morr%2C+North+Karachi",eventDate:"2026-12-23T19:00:00+05:00"};
document.querySelectorAll("[data-detail]").forEach((element)=>{const key=element.dataset.detail;if(invitation[key])element.textContent=invitation[key]});
document.querySelector("#map-link").href=invitation.mapUrl;

function updateCountdown(){const remaining=new Date(invitation.eventDate).getTime()-Date.now();if(remaining<=0){document.querySelector("#countdown-title").textContent="Today is the day";["days","hours","minutes","seconds"].forEach((id)=>document.getElementById(id).textContent="00");return}const values={days:Math.floor(remaining/86400000),hours:Math.floor(remaining/3600000%24),minutes:Math.floor(remaining/60000%60),seconds:Math.floor(remaining/1000%60)};Object.entries(values).forEach(([unit,value])=>{document.getElementById(unit).textContent=unit==="days"?String(value).padStart(3,"0"):String(value).padStart(2,"0")})}
updateCountdown();window.setInterval(updateCountdown,1000);

let audioContext,musicGain,padOscillators=[],chordTimer,melodyTimer,chordIndex=0,melodyIndex=0,musicIsPlaying=false;
const chords=[[220,277.18,329.63],[196,246.94,293.66],[174.61,220,261.63],[196,246.94,293.66]],melody=[440,493.88,587.33,493.88,440,392,329.63,392],musicButton=document.querySelector("#music-toggle"),musicBars=document.querySelector(".music-bars");
function setMusicState(isPlaying){musicIsPlaying=isPlaying;musicBars.classList.toggle("is-playing",isPlaying);musicButton.setAttribute("aria-label",isPlaying?"Turn music off":"Turn music on");musicButton.title=isPlaying?"Turn music off":"Turn music on"}
function playMelodyNote(){if(!audioContext||!musicGain)return;const now=audioContext.currentTime,oscillator=audioContext.createOscillator(),volume=audioContext.createGain();oscillator.type="sine";oscillator.frequency.value=melody[melodyIndex%melody.length];melodyIndex+=1;volume.gain.setValueAtTime(.0001,now);volume.gain.exponentialRampToValueAtTime(.15,now+.12);volume.gain.exponentialRampToValueAtTime(.0001,now+1.5);oscillator.connect(volume);volume.connect(musicGain);oscillator.start(now);oscillator.stop(now+1.55)}
function startMusic(){const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return;if(!audioContext)audioContext=new AudioContextClass();audioContext.resume();musicGain=audioContext.createGain();musicGain.gain.setValueAtTime(.32,audioContext.currentTime);musicGain.connect(audioContext.destination);const now=audioContext.currentTime;chords[chordIndex%chords.length].forEach((frequency)=>{const oscillator=audioContext.createOscillator(),volume=audioContext.createGain();oscillator.type="sine";oscillator.frequency.value=frequency;volume.gain.value=.12;oscillator.connect(volume);volume.connect(musicGain);oscillator.start(now);padOscillators.push({oscillator,volume})});chordTimer=window.setInterval(()=>{chordIndex=(chordIndex+1)%chords.length;chords[chordIndex].forEach((frequency,index)=>padOscillators[index]?.oscillator.frequency.setTargetAtTime(frequency,audioContext.currentTime,1.1))},6500);playMelodyNote();melodyTimer=window.setInterval(playMelodyNote,1900);setMusicState(true)}
function stopMusic(){if(!audioContext||!musicIsPlaying)return;window.clearInterval(chordTimer);window.clearInterval(melodyTimer);const fadeGain=musicGain,fadingOscillators=padOscillators;padOscillators=[];musicGain=null;fadeGain.gain.setTargetAtTime(.0001,audioContext.currentTime,.16);window.setTimeout(()=>fadingOscillators.forEach(({oscillator})=>{try{oscillator.stop()}catch{}}),700);setMusicState(false)}
musicButton.addEventListener("click",()=>musicIsPlaying?stopMusic():startMusic());

const opening=document.querySelector("#opening"),openButton=document.querySelector("#open-invitation"),content=document.querySelector("#invitation-content");
openButton.addEventListener("click",()=>{opening.classList.add("is-open");openButton.disabled=true;content.classList.add("is-visible");content.setAttribute("aria-hidden","false");document.querySelector("#floating-controls").hidden=false;window.setTimeout(()=>content.classList.add("is-revealed"),50);window.setTimeout(()=>document.querySelector("#welcome").scrollIntoView({behavior:"smooth"}),650);startMusic()});

async function shareInvitation(){const data={title:"Irfan Ki Shadi Ka Card",text:`You are cordially invited to celebrate the wedding of ${invitation.groom} and ${invitation.bride} on ${invitation.date} at ${invitation.venue}, ${invitation.venueAddress}.`,url:location.href};if(navigator.share){try{await navigator.share(data);return}catch(error){if(error.name==="AbortError")return}}await shareFallback(data)}
async function shareFallback(data){const shareText=`${data.text}\n${data.url}`;let copied=false;try{await navigator.clipboard.writeText(shareText);copied=true}catch{const field=document.createElement("textarea");field.value=shareText;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();try{copied=document.execCommand("copy")}catch{}field.remove()}const notice=document.querySelector("#share-notice");notice.replaceChildren();if(copied){notice.textContent="Invitation copied. Paste it into WhatsApp or a message."}else{notice.textContent="Copy this invitation link: ";const link=document.createElement("a");link.href=data.url;link.textContent=data.url;link.target="_blank";link.rel="noopener noreferrer";notice.append(link)}notice.hidden=false;window.clearTimeout(shareNoticeTimer);shareNoticeTimer=window.setTimeout(()=>{notice.hidden=true},5000)}
let shareNoticeTimer;
document.querySelector("#share-button").addEventListener("click",shareInvitation);document.querySelector("#share-mini").addEventListener("click",shareInvitation);

const modal=document.querySelector("#image-modal"),modalClose=document.querySelector("#modal-close"),zoomButton=document.querySelector("#zoom-card");
function closeModal(){modal.hidden=true;document.body.style.overflow="";zoomButton.focus()}
zoomButton.addEventListener("click",()=>{modal.hidden=false;document.body.style.overflow="hidden";modalClose.focus()});modalClose.addEventListener("click",closeModal);modal.addEventListener("click",(event)=>{if(event.target===modal)closeModal()});document.addEventListener("keydown",(event)=>{if(event.key==="Escape"&&!modal.hidden)closeModal()});

document.querySelector("#download-card").addEventListener("click",()=>{
	const image=document.querySelector(".card-frame img"),canvas=document.createElement("canvas");
	canvas.width=760;canvas.height=1120;
	try{
		const context=canvas.getContext("2d");
		context.fillStyle="#fffdf5";context.fillRect(0,0,canvas.width,canvas.height);
		context.drawImage(image,0,0,canvas.width,canvas.height);
		const link=document.createElement("a");
		link.download="irfan-ashiq-wedding-invitation.png";
		link.href=canvas.toDataURL("image/png");
		link.hidden=true;document.body.append(link);
		link.click();
		link.remove();
	}catch{
		const link=document.createElement("a");
		link.href="assets/wedding-card.svg";
		link.download="irfan-ashiq-wedding-invitation.svg";
		link.hidden=true;document.body.append(link);
		link.click();
		link.remove();
	}
});

if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
	const flowerGlyphs=["✿","❀","✽"],flowerColors=["","rose","ivory"];
	let lastFlowerTime=0;
	document.addEventListener("pointermove",(event)=>{
		if(event.pointerType!=="mouse"&&event.pointerType!=="pen")return;
		const now=performance.now();
		if(now-lastFlowerTime<60)return;
		lastFlowerTime=now;
		for(let index=0;index<3;index+=1){
			const flower=document.createElement("span");
			flower.className=`cursor-flower ${flowerColors[Math.floor(Math.random()*flowerColors.length)]}`;
			flower.textContent=flowerGlyphs[Math.floor(Math.random()*flowerGlyphs.length)];
			flower.style.left=`${event.clientX+(Math.random()-.5)*18}px`;
			flower.style.top=`${event.clientY+(Math.random()-.5)*14}px`;
			flower.style.fontSize=`${12+Math.random()*8}px`;
			flower.style.animationDelay=`${Math.random()*.12}s`;
			document.body.append(flower);
			window.setTimeout(()=>flower.remove(),1400);
		}
	});
}

