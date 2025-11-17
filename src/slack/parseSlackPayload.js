module.exports = function parseSlackPayload($json) {
    const raw = $json.body?.payload;
    if (!raw) throw new Error("Slack payload not found.");
  
    const payload = JSON.parse(raw);
    const buttonValue = JSON.parse(payload.actions?.[0]?.value || "{}");
  
    return {
      action: buttonValue.action,
      reportId: buttonValue.reportId,
      userId: payload.user?.id,
      channelId: payload.channel?.id,
      originalTs: payload.message?.ts,
      payload,
    };
  };
  