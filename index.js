const closeBtn = document.getElementById("closeBtn");
const showGuideBtn = document.getElementById("showGuideBtn");
const card = document.getElementById("watchGuideCard");
const clearInput2 = document.getElementById("clearInput2");
const iframe = document.getElementById("videoFrame");
const linkLogsDisplay = document.getElementById("linkLogsDisplay");
const showLogsBtn = document.getElementById("showLogsBtn");

const linkInput = document.getElementById("linkInput");
const linkInput2 = document.getElementById("linkInput2");
const seasonInput = document.getElementById("seasonInput");
const episodeInput = document.getElementById("episodeInput");

const messageTv = document.getElementById("messageTv");
const messageMovie = document.getElementById("messageMovie");
const linkLogs = JSON.parse(localStorage.getItem("linkLogs")) || [];

linkInput.value = localStorage.getItem("tvLink");
linkInput2.value = localStorage.getItem("movieLink");



if(!linkInput2.value){ 
    clearInput2.style.display = "none"; 
} else {
    clearInput2.onclick = () => {
        clearInput2.style.display = "none";
        localStorage.removeItem("movieLink");
        linkInput2.value = "";
    };
};
showGuideBtn.style.display = "none";
showLogsBtn.textContent = "Show Logs";

function closeCard(){
    card.style.display = "none";
    showGuideBtn.style.display = "block"
};
function showGuide(){
    card.style.display = "block"
    showGuideBtn.style.display = "none";
};



linkInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") seasonInput.focus();
});
linkInput2.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getIdFromLinkMovie()
    };
});
seasonInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") episodeInput.focus();
});
episodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getIdFromTvShow();
    }
});
linkInput2.addEventListener("input", (e) => {
    if(linkInput2.value) {
        clearInput2.style.display = "block";
        clearInput2.onclick = () => {
            clearInput2.style.display = "none";
            localStorage.removeItem("movieLink");
            linkInput2.value = "";
        };
    } else clearInput2.style.display = "none";
});


function getIdFromTvShow(){
    if(!linkInput.value || !seasonInput.value || !episodeInput.value) {

        messageTv.textContent = "⚠ Please fill in all fields first";
        messageTv.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageTv.textContent = "";
          messageTv.className = "";
        }, 8000);
        return console.log("Empty");
    }
    else if(isNaN(seasonInput.value) || isNaN(episodeInput.value)) {
        messageTv.textContent = "⚠ Season and Episode must be numbers";
        messageTv.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageTv.textContent = "";
          messageTv.className = "";
        }, 8000);
        return console.log("Season and Episode must be numbers");
    };

    const inputValue = linkInput.value || linkInput.textContent;
    const start = 27;
    const end = inputValue.indexOf("/", start);
    result = inputValue.slice(start, end);

    messageTv.textContent = "Submitted successfully!";
    messageTv.className = "text-success alert alert-success";
    setTimeout(() => {
        messageTv.textContent = "";
        messageTv.className = "";
    }, 8000);
    localStorage.setItem("tvLink", inputValue);
    linkLogs.push(inputValue);

    localStorage.setItem("linkLogs", JSON.stringify(linkLogs));
    return {
        id: result,
        season: seasonInput.value,
        episode: episodeInput.value
    };
};
function getIdFromLinkMovie(){
 
    if(!linkInput2.value) {
        messageMovie.textContent = "⚠ Please fill in field first";
        messageMovie.className = "text-danger alert alert-danger";
        setTimeout(() => {
          messageMovie.textContent = "";
          messageMovie.className = "";
        }, 8000);
        return console.log("Empty");
    };

    const inputValue = linkInput2.value || linkInput2.textContent;
    const start = 27;
    const end = inputValue.indexOf("/", start);

    result = inputValue.slice(start, end);
    messageMovie.textContent = "Submitted successfully!";
    messageMovie.className = "text-success alert alert-success";
    setTimeout(() => {
        messageMovie.textContent = "";
        messageMovie.className = "";
    }, 8000);
    localStorage.setItem("movieLink", inputValue);
    linkLogs.push(inputValue);

    localStorage.setItem("linkLogs", JSON.stringify(linkLogs));
    return result;
};


function loadVideo() {
    const ID = getIdFromTvShow().id;
    const season = getIdFromTvShow().season;
    const episode = getIdFromTvShow().episode; 
    iframe.src = ` https://vaplayer.ru/embed/tv/${ID}/S${season}E${episode}`;
};
function loadVideoMovie() {
    const ID = getIdFromLinkMovie();
    iframe.src = ` https://vaplayer.ru/embed/movie/${ID}?skin=cinematic&color=ff0000`;
};



showLogsBtn.addEventListener("click", () => {
    showLogsBtn.disabled = true;
    linkLogs.forEach(link => {
        const log = document.createElement("div");
        log.className = "d-flex rounded-0 my-2 shadow shadow-1";
        log.style.color = "white"
        log.textContent = link;
        linkLogsDisplay.appendChild(log);
    });
});


function clearLogs(){
    linkLogsDisplay.replaceChildren();
    linkLogsDisplay.innerHTML = "";
    localStorage.removeItem("linkLogs");
};