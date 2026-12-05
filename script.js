const youtubeUrl = "https://youtube.com/live/mNs2TJ4UbXU?feature=share";
const gateStage = document.querySelector("[data-gate-stage]");
const gateToggle = document.querySelector(".gate-toggle");
const gateInstruction = document.querySelector(".gate-instruction");
const invitationDialog = document.querySelector(".invitation-dialog");
const streamLink = document.querySelector("[data-stream-link]");
const templeAudio = document.querySelector("[data-temple-audio]");
const soundToggle = document.querySelector("[data-sound-toggle]");
const soundLabel = document.querySelector("[data-sound-label]");
const soundStatus = document.querySelector("[data-sound-status]");
const streamLabel = "Watch the livestream on YouTube";
const comingSoonLabel = "YouTube livestream link coming soon";

function setStreamLink(element) {
  if (youtubeUrl) {
    element.href = youtubeUrl;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.setAttribute("aria-label", streamLabel);
    element.classList.remove("is-disabled");
    element.removeAttribute("aria-disabled");
  } else {
    element.removeAttribute("href");
    element.removeAttribute("target");
    element.removeAttribute("rel");
    element.setAttribute("aria-label", comingSoonLabel);
    element.classList.add("is-disabled");
    element.setAttribute("aria-disabled", "true");
  }
}

function updateSoundControl(isPlaying) {
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundLabel.textContent = isPlaying ? "Sound On" : "Sound Off";
}

async function playTempleSound() {
  try {
    await templeAudio.play();
    updateSoundControl(true);
    soundStatus.textContent = "";
  } catch (error) {
    updateSoundControl(false);
    soundStatus.textContent = "Sound could not start. Tap to try again.";
    console.error("Temple sound playback failed:", error);
  }
}

function openInvitation() {
  const isOpening = !gateStage.classList.contains("is-open");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (templeAudio.paused) void playTempleSound();

  if (isOpening) {
    gateStage.classList.add("is-open");
    gateToggle.querySelector(".gate-action-label").textContent = "The gates are open";
    gateInstruction.textContent = "The invitation is revealed";
  }

  window.setTimeout(() => {
    if (!invitationDialog.open) {
      invitationDialog.showModal();
      gateToggle.setAttribute("aria-expanded", "true");
    }
  }, isOpening && !reducedMotion ? 1200 : 0);
}

gateToggle.addEventListener("click", openInvitation);
document.querySelector("[data-open-invitation]").addEventListener("click", openInvitation);
soundToggle.addEventListener("click", () => {
  if (templeAudio.paused) {
    void playTempleSound();
  } else {
    templeAudio.pause();
    updateSoundControl(false);
  }
});
document.querySelector(".invitation-close").addEventListener("click", () => invitationDialog.close());
invitationDialog.addEventListener("close", () => {
  gateToggle.setAttribute("aria-expanded", "false");
  gateStage.classList.remove("is-open");
  gateToggle.querySelector(".gate-action-label").textContent = "Open Vaikunta gates";
  gateInstruction.textContent = "Tap the gates to enter the celebration";
  templeAudio.pause();
  updateSoundControl(false);
});
invitationDialog.addEventListener("click", (event) => {
  if (event.target === invitationDialog) invitationDialog.close();
});

setStreamLink(streamLink);
