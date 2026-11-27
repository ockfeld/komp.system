/* OFÖRMÖGET KOMPLEX [PRIVATE COLLECTION] — 90s VN Controller */
const SIM_LINES = [
  {
    speaker: "[ ockfeld ]",
    location: "private archive // node 08",
    text: "\"To understand why modern independent music scenes fail so completely at carrying real existential weight, you have to strip away the mythology surrounding 'lo-fi authenticity' and look directly at the physics of conviction.\""
  },
  {
    speaker: "[ ockfeld ]",
    location: "tape mechanics // section 01",
    text: "\"Next to true musical conviction, Johnston’s style sounds like the sad piddle a puppy makes on a kitchen floor—an involuntary, powerless leak of fragility that begs for sympathy rather than commanding space.\""
  },
  {
    speaker: "[ ockfeld ]",
    location: "tape mechanics // section 01",
    text: "\"Fidelity is never the variable that creates substance. Conviction and command of time are.\""
  },
  {
    speaker: "[ ockfeld ]",
    location: "tystnads-kultur // section 02",
    text: "\"Hearing Korn’s 'Daddy' ruptures that conditioning... Instead of staring blindly into internal trauma alone, you are hearing another man—someone who survived the exact same nightmare—project that terror outward through disciplined, heavy musical armor.\""
  },
  {
    speaker: "[ ockfeld ]",
    location: "sovereignty // section 03",
    text: "\"True DIY energy hits straight between the eyes because the musicians actually command their instruments and refuse to self-censor—claiming total sovereignty over their own history.\""
  }
];

let currentIdx = 0;

function renderSimLine(idx) {
  currentIdx = (idx + SIM_LINES.length) % SIM_LINES.length;
  const item = SIM_LINES[currentIdx];

  const speakerEl = document.getElementById("sim-speaker");
  const locEl = document.getElementById("sim-location");
  const textEl = document.getElementById("sim-text");
  const counterEl = document.getElementById("sim-counter");

  if (speakerEl) speakerEl.textContent = item.speaker;
  if (locEl) locEl.textContent = item.location;
  if (textEl) textEl.textContent = item.text;
  if (counterEl) counterEl.textContent = `0${currentIdx + 1}/0${SIM_LINES.length}`;
}

function jumpToAnchor(id, lineIdx) {
  if (typeof lineIdx === "number") renderSimLine(lineIdx);
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectSimSlot(slotId) {
  document.querySelectorAll(".slot-entry").forEach(el => el.classList.remove("selected"));
  const active = document.getElementById(slotId);
  if (active) active.classList.add("selected");

  const essayEl = document.getElementById("essay-08-article");
  const sealedEl = document.getElementById("sealed-notice");

  if (slotId === "slot-08") {
    if (sealedEl) sealedEl.style.display = "none";
    if (essayEl) essayEl.style.display = "block";
    renderSimLine(0);
  } else {
    if (essayEl) essayEl.style.display = "none";
    if (sealedEl) {
      sealedEl.style.display = "block";
      document.getElementById("sealed-slot-label").textContent = active.getAttribute("data-title");
    }
  }
}

function toggleSimModal(open) {
  const modal = document.getElementById("sim-backlog-modal");
  if (!modal) return;
  if (open) modal.classList.add("open");
  else modal.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSimLine(0);

  const box = document.getElementById("sim-dialogue-box");
  if (box) {
    box.addEventListener("click", () => renderSimLine(currentIdx + 1));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleSimModal(false);
  });
});
