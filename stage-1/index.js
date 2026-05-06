const log = require("./logger");

const notifications = [
  {
    Type: "Placement",
    Message: "Amazon Hiring Drive",
    Timestamp: "2026-05-06T10:00:00",
  },
  {
    Type: "Result",
    Message: "Mid Semester Results Published",
    Timestamp: "2026-05-06T09:00:00",
  },
  {
    Type: "Event",
    Message: "Hackathon Tomorrow",
    Timestamp: "2026-05-05T08:00:00",
  },
  {
    Type: "Placement",
    Message: "Microsoft Internship Opportunity",
    Timestamp: "2026-05-06T11:00:00",
  },
];

const priorityWeight = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function processNotifications() {
  log("Notification processing started");

  const sortedNotifications = notifications.sort((a, b) => {
    const weightA = priorityWeight[a.Type];

    const weightB = priorityWeight[b.Type];

    if (weightA !== weightB) {
      return weightB - weightA;
    }

    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });

  const top10 = sortedNotifications.slice(0, 10);

  console.log("\n===== TOP PRIORITY NOTIFICATIONS =====\n");

  top10.forEach((n, index) => {
    console.log(`${index + 1}. ${n.Type}`);

    console.log(`Message: ${n.Message}`);

    console.log(`Timestamp: ${n.Timestamp}`);

    console.log("--------------------------------");
  });

  log("Notifications displayed");
}

processNotifications();
