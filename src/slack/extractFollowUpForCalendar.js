module.exports = function extractFollowUpForCalendar(followUpItems) {
    return followUpItems.map(item => {
      const [team, ...rest] = item.text.split(":");
      return {
        team: team.trim(),
        content: rest.join(":").trim(),
        dueDate: item.dueDate
      };
    });
  };
  