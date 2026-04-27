const subjects = [
  "Toán",
  "Ngữ văn",
  "Tiếng Anh",
  "Vật lý",
  "Hóa học",
  "Sinh học",
  "Lịch sử",
  "Địa lý",
  "Giáo dục công dân",
  "Tin học"
];

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

const moodTips = {
  Happy: "Use active recall + short quiz games to keep momentum high.",
  Tired: "Start with a 20-minute focus block, then take a 5-minute break.",
  Motivated: "Try deep work: 50 minutes focus + 10 minutes review.",
  Calm: "Use spaced repetition and summarize each key concept.",
  Stressed: "Do one small topic first, breathe, then use Pomodoro 25/5."
};

const subjectElement = document.getElementById("subject");
const suggestionElement = document.getElementById("study-suggestion");
const weeklyPlannerElement = document.getElementById("weekly-planner");
const calendarSummaryElement = document.getElementById("calendar-summary");
const libraryListElement = document.getElementById("library-list");

let events = JSON.parse(localStorage.getItem("studyEvents") || "[]");
let libraryItems = JSON.parse(localStorage.getItem("studyLibrary") || "[]");

function initSubjectOptions() {
  subjectElement.innerHTML = `<option value="">Choose subject</option>${subjects
    .map((subject) => `<option>${subject}</option>`)
    .join("")}`;
}

function initWeeklyPlanner() {
  weeklyPlannerElement.innerHTML = weekdays
    .map(
      (day) => `
      <div class="planner-day">
        <div class="day-row">
          <strong>${day}</strong>
          <input type="text" data-day="${day}" placeholder="What will you study?" />
        </div>
      </div>
    `
    )
    .join("");
}

function buildSuggestion({ wakeTime, mood, subject, duration }) {
  const hours = Number(duration);
  const baseMethod = moodTips[mood] || "Use Pomodoro 25/5 for clear structure.";

  const intensityTip =
    hours <= 1
      ? "Keep it simple: choose one chapter + one quick review."
      : hours <= 3
      ? "Split time into learn, practice, and recap blocks."
      : "Use 3 cycles: study, practice questions, and final summary.";

  return `You woke up at ${wakeTime}, feel ${mood.toLowerCase()}, and plan ${hours} hour(s) of ${subject}. ${baseMethod} ${intensityTip}`;
}

function renderEvents() {
  if (!events.length) {
    calendarSummaryElement.innerHTML = "<p>No events yet. Add an important date 🌟</p>";
    return;
  }

  calendarSummaryElement.innerHTML = events
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(
      (event) =>
        `<div class="event-chip"><strong>${event.date}</strong>: ${event.title}</div>`
    )
    .join("");
}

function renderLibrary() {
  if (!libraryItems.length) {
    libraryListElement.innerHTML = "<p>Your study library is empty. Add your first book 📖</p>";
    return;
  }

  libraryListElement.innerHTML = libraryItems
    .map(
      (item, index) => `
      <article class="library-item">
        <h3>${item.subject} - ${item.book}</h3>
        <p>${item.note || "No notes yet."}</p>
        <button data-delete="${index}">Delete</button>
      </article>
    `
    )
    .join("");
}

document.getElementById("new-day-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const wakeTime = document.getElementById("wakeTime").value;
  const mood = document.getElementById("mood").value;
  const subject = subjectElement.value;
  const duration = document.getElementById("duration").value;

  suggestionElement.textContent = buildSuggestion({ wakeTime, mood, subject, duration });
});

document.getElementById("event-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const date = document.getElementById("eventDate").value;
  const title = document.getElementById("eventTitle").value.trim();

  events.push({ date, title });
  localStorage.setItem("studyEvents", JSON.stringify(events));
  event.target.reset();
  renderEvents();
});

document.getElementById("library-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const subject = document.getElementById("librarySubject").value.trim();
  const book = document.getElementById("libraryBook").value.trim();
  const note = document.getElementById("libraryNote").value.trim();

  libraryItems.push({ subject, book, note });
  localStorage.setItem("studyLibrary", JSON.stringify(libraryItems));
  event.target.reset();
  renderLibrary();
});

libraryListElement.addEventListener("click", (event) => {
  const deleteIndex = event.target.getAttribute("data-delete");
  if (deleteIndex === null) {
    return;
  }

  libraryItems = libraryItems.filter((_, index) => index !== Number(deleteIndex));
  localStorage.setItem("studyLibrary", JSON.stringify(libraryItems));
  renderLibrary();
});

initSubjectOptions();
initWeeklyPlanner();
renderEvents();
renderLibrary();
