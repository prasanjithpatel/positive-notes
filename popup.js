const messages = [
    "You're doing better than you think",
    "Today's a good day to be kind to yourself",
    "Your effort matters, even when it's small",
    "Progress, not perfection ✨",
    "One step at a time is still progress"
  ];
  
  document.addEventListener("DOMContentLoaded", () => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("note-text").innerText = msg;
  });
  