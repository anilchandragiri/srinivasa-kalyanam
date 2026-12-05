// Add the event schedule here. Use the public channel or livestream URL, never the RTMP ingest endpoint.
const eventDetails = {
  date: "Sunday, 6 December 2026",
  time: "10:00 AM onwards",
  event: "Srinivasa Kalyanam",
  format: "YouTube livestream",
  youtubeUrl: "https://youtube.com/live/mNs2TJ4UbXU?feature=share",
};

const dialog = document.querySelector(".details-dialog");
const deityName = document.querySelector("[data-dialog-deity]");
const streamLabel = "Watch the livestream on YouTube";
const comingSoonLabel = "YouTube livestream link coming soon";

function setText(selector, value, fallback) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value || fallback;
  });
}

function setStreamLink(element, labelSelector, label) {
  const labelElement = element.querySelector(labelSelector);
  if (eventDetails.youtubeUrl) {
    element.href = eventDetails.youtubeUrl;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.classList.remove("is-disabled");
    element.removeAttribute("aria-disabled");
  } else {
    element.removeAttribute("href");
    element.removeAttribute("target");
    element.removeAttribute("rel");
    element.classList.add("is-disabled");
    element.setAttribute("aria-disabled", "true");
  }
  labelElement.textContent = eventDetails.youtubeUrl ? label : comingSoonLabel;
}

function updateEventDetails() {
  setText("[data-event-date], [data-dialog-date]", eventDetails.date, "To be announced");
  setText("[data-event-time], [data-dialog-time]", eventDetails.time, "To be announced");
  setText("[data-event-name], [data-dialog-event]", eventDetails.event, "Srinivasa Kalyanam");
  setText("[data-event-format], [data-dialog-format]", eventDetails.format, "YouTube livestream");
  setStreamLink(document.querySelector("[data-stream-link]"), "[data-stream-label]", streamLabel);
  setStreamLink(document.querySelector("[data-dialog-stream]"), "[data-dialog-stream-label]", streamLabel);
}

function openDetails(name) {
  deityName.textContent = name || "Lord Balaji (Venkateswara)";
  if (!dialog.open) dialog.showModal();
}

document.querySelectorAll(".deity-card").forEach((card) => {
  card.addEventListener("click", () => openDetails(card.dataset.deity));
});

document.querySelectorAll("[data-open-details]").forEach((button) => {
  button.addEventListener("click", () => openDetails("Lord Balaji, Goddess Padmavati, Sridevi & Bhudevi"));
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

updateEventDetails();
