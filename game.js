const input = document.getElementById("youtubeURL");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const videoList = document.getElementById("videoList");
const counter = document.getElementById("counter");
const message = document.getElementById("message");

let videos = [];

try {
  videos = JSON.parse(
    localStorage.getItem("youtubeVideos") || "[]"
  );

  if (!Array.isArray(videos)) videos = [];
} catch {
  videos = [];
}

function saveVideos() {
  localStorage.setItem(
    "youtubeVideos",
    JSON.stringify(videos)
  );
}

function validateURL(value) {
  try {
    const url = new URL(value.trim());

    const allowedDomains = [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "music.youtube.com",
      "youtu.be"
    ];

    if (
      url.protocol !== "https:" ||
      !allowedDomains.includes(url.hostname)
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function showMessage(text) {
  message.textContent = text;
}

function addVideo() {
  const url = validateURL(input.value);

  if (!url) {
    showMessage("Please enter a valid YouTube URL.");
    return;
  }

  if (videos.length >= 50) {
    showMessage("Maximum limit is 50 videos.");
    return;
  }

  if (videos.includes(url)) {
    showMessage("This URL is already in your list.");
    return;
  }

  videos.push(url);

  saveVideos();
  renderVideos();

  input.value = "";
  showMessage("Video added successfully!");
}

function openVideo(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function deleteVideo(index) {
  videos.splice(index, 1);

  saveVideos();
  renderVideos();

  showMessage("Video removed.");
}

function renderVideos() {
  videoList.innerHTML = "";

  videos.forEach((url, index) => {
    const item = document.createElement("div");
    item.className = "video-item";

    const text = document.createElement("p");
    text.textContent = `${index + 1}. ${url}`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const openBtn = document.createElement("button");
    openBtn.className = "open-btn";
    openBtn.textContent = "Open";

    openBtn.addEventListener("click", () => {
      openVideo(url);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      deleteVideo(index);
    });

    actions.appendChild(openBtn);
    actions.appendChild(deleteBtn);

    item.appendChild(text);
    item.appendChild(actions);

    videoList.appendChild(item);
  });

  counter.textContent = `${videos.length} / 50`;
}

addBtn.addEventListener("click", addVideo);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addVideo();
  }
});

clearBtn.addEventListener("click", () => {
  if (confirm("Delete all saved YouTube URLs?")) {
    videos = [];
    saveVideos();
    renderVideos();
    showMessage("All videos cleared.");
  }
});

renderVideos();
