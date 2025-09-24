// Messages
const messages = [
    "You're doing better than you think",
    "Today's a good day to be kind to yourself",
    "Your effort matters, even when it's small",
    "Progress, not perfection ✨",
    "One step at a time is still progress"
  ];
  
  // Helper: pick random message
  function getRandomMessage() {
    return messages[Math.floor(Math.random() * messages.length)];
  }
  
  // Create a notification
  function showNote() {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "sticky.png",
      title: "Positive Note",
      message: getRandomMessage(),
      priority: 2
    });
  }
  
  // Schedule alarms (Tue & Thu at 11am)
  chrome.runtime.onInstalled.addListener(() => {
    // Clear existing alarms
    chrome.alarms.clearAll(() => {
      // Tuesday 11:00
      chrome.alarms.create("tuesday", {
        when: getNextAlarmTime(2, 11), // 2 = Tuesday
        periodInMinutes: 7 * 24 * 60   // repeat weekly
      });
      // Thursday 11:00
      chrome.alarms.create("thursday", {
        when: getNextAlarmTime(4, 11), // 4 = Thursday
        periodInMinutes: 7 * 24 * 60
      });
    });
  });
  
  // Handle alarms
  chrome.alarms.onAlarm.addListener((alarm) => {
    showNote();
  });
  
  // Utility: get timestamp for next weekday+hour
  function getNextAlarmTime(weekday, hour) {
    const now = new Date();
    const result = new Date();
  
    result.setHours(hour, 0, 0, 0);
  
    // Day of week: 0=Sun,1=Mon,...6=Sat
    let daysUntil = (weekday - now.getDay() + 7) % 7;
    if (daysUntil === 0 && now.getTime() > result.getTime()) {
      daysUntil = 7;
    }
  
    result.setDate(now.getDate() + daysUntil);
    return result.getTime();
  }


// // Messages
// const messages = [
//     "You're doing better than you think",
//     "Today's a good day to be kind to yourself",
//     "Your effort matters, even when it's small",
//     "Progress, not perfection ✨",
//     "One step at a time is still progress"
//   ];
  
//   // Helper: pick random message
//   function getRandomMessage() {
//     return messages[Math.floor(Math.random() * messages.length)];
//   }
  
//   // Create a notification
//   function showNote() {
//     chrome.notifications.create({
//       type: "basic",
//       iconUrl: "sticky.png",
//       title: "Positive Note",
//       message: getRandomMessage(),
//       priority: 2
//     }, (id) => {
//       // Auto-close after 10s so you don’t need to dismiss manually
//       setTimeout(() => chrome.notifications.clear(id), 10000);
//     });
//   }
  
//   // 🚀 TEST MODE: Fire every 1 minute
//   chrome.runtime.onInstalled.addListener(() => {
//     chrome.alarms.clearAll(() => {
//       chrome.alarms.create("test", {
//         when: Date.now() + 30 * 1000, // first alarm 30s after install/reload
//         periodInMinutes: 1            // repeat every 1 min
//       });
//     });
//   });
  
//   // Handle alarms
//   chrome.alarms.onAlarm.addListener((alarm) => {
//     showNote();
//   });
  