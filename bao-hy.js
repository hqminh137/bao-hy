const opening = document.getElementById("opening");
const openButton = opening.querySelector(".open-button");
function openInvitation() {
  opening.classList.add("is-open");
  document.body.classList.remove("is-locked");

  const audio = document.getElementById("weddingAudio");
  const musicButton = document.getElementById("musicToggle");

  if (audio && audio.paused) {
    audio
      .play()
      .then(() => {
        musicButton?.classList.add("is-playing");
        if (musicButton) musicButton.title = "Tắt nhạc";
      })
      .catch((error) => {
        console.log("Trình duyệt chưa cho phép tự phát nhạc:", error);
      });
  }

  window.setTimeout(() => opening.setAttribute("aria-hidden", "true"), 900);
}
opening.addEventListener("click", openInvitation);
opening.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});
openButton.addEventListener("click", (event) => {
  event.stopPropagation();
  openInvitation();
});

// =====================================
// SỔ LƯU BÚT - GUESTBOOK
// =====================================

const guestNameInput = document.getElementById("guestName");
const guestMessageInput = document.getElementById("guestMessage");
const guestbookStatus = document.getElementById("guestbookStatus");
const guestbookEntries = document.getElementById("guestbookEntries");

const GUESTBOOK_KEY = "minh-uyen-guestbook";

let suggestionIndex = 0;

// Đọc danh sách lời chúc
function getGuestbookEntries() {
  try {
    return JSON.parse(localStorage.getItem(GUESTBOOK_KEY) || "[]");
  } catch {
    return [];
  }
}

// =====================================
// CÁ NHÂN HÓA TÊN NGƯỜI NHẬN
// =====================================

function formatRecipientName(value) {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("vi-VN")
    .split(" ")
    .map((word) => word.charAt(0).toLocaleUpperCase("vi-VN") + word.slice(1))
    .join(" ");
}

const params = new URLSearchParams(window.location.search);
const recipient = params.get("to") || "";

const greetingTitle = document.getElementById("greetingTitle");
const guestGreeting = document.getElementById("guestGreeting");

const normalizedRecipient = recipient
  .trim()
  .replace(/\s+/g, " ")
  .toLocaleLowerCase("vi-VN");

let greeting = "Thân gửi";
let recipientName = "Quý khách";

if (normalizedRecipient === "cháu quỳnh") {
  greeting = "Thân gửi";
  recipientName = "Cháu Quỳnh";
} else if (normalizedRecipient === "anh chị") {
  greeting = "Kính gửi";
  recipientName = "Anh Chị";
} else if (recipient) {
  recipientName = formatRecipientName(recipient);
}

if (greetingTitle) {
  greetingTitle.textContent = greeting;
}

if (guestGreeting) {
  guestGreeting.textContent = "";

  const strong = document.createElement("strong");
  const span = document.createElement("span");

  span.className = "recipient-name";
  span.textContent = recipientName;

  strong.appendChild(span);
  guestGreeting.appendChild(strong);
}

// =====================================
// NHẠC NỀN WEBSITE
// =====================================

const musicButton = document.getElementById("musicToggle");
const audio = document.getElementById("weddingAudio");

if (musicButton && audio) {
  audio.volume = 0.6;

  musicButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicButton.classList.add("is-playing");
        musicButton.title = "Tắt nhạc";
      } catch (error) {
        console.error("Không thể phát nhạc:", error);
      }
    } else {
      audio.pause();
      musicButton.classList.remove("is-playing");
      musicButton.title = "Bật nhạc";
    }
  });

  audio.addEventListener("ended", () => {
    musicButton.classList.remove("is-playing");
  });
}

// ===============================
// ALBUM ẢNH CƯỚI - SWIPER
// ===============================

const albumTotal = 8;

const albumSwiper = new Swiper(".wedding-swiper", {
  effect: "coverflow",
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,

  // Chuyển động chậm và mượt hơn
  speed: 850,

  grabCursor: true,
  watchSlidesProgress: true,

  // Giảm độ dịch chuyển giữa các ảnh
  coverflowEffect: {
    rotate: 0,
    stretch: -25,
    depth: 100,
    modifier: 1,
    slideShadows: false,
  },

  autoplay: false,

  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },

  // Tối ưu cập nhật vị trí slide
  roundLengths: true,
  observer: true,
  observeParents: true,

  on: {
    init: function () {
      updateAlbumCounter(this);
    },

    slideChange: function () {
      updateAlbumCounter(this);
    },
  },
});

// Cập nhật số thứ tự ảnh
function updateAlbumCounter(swiper) {
  const counter = document.getElementById("albumCounter");

  if (!counter) return;

  const current = swiper.realIndex + 1;

  counter.textContent = `${String(current).padStart(2, "0")} / ${String(albumTotal).padStart(2, "0")}`;
}

// Nút ảnh trước
const albumPrev = document.getElementById("albumPrev");

albumPrev.addEventListener("click", () => {
  albumSwiper.slidePrev();
});

// Nút ảnh tiếp theo
const albumNext = document.getElementById("albumNext");

albumNext.addEventListener("click", () => {
  albumSwiper.slideNext();
});
