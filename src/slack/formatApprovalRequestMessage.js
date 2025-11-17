module.exports = function formatApprovalRequestMessage($json) {
    const report = $json.report;
    const followUp = $json.followUp;
    const timestamp = $json.timestamp;
    const dueDate = $json.dueDate;
  
    const blocks = [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `안녕하세요👋  
  DocFlow AI에서 자동 생성된 이번 주 보고서와 추후 진행 사항이 도착했습니다.
  
  >*Last updated:* ${timestamp}`
        }
      },
      {
        type: "header",
        text: { type: "plain_text", text: "이번 주 팀 보고서 & Follow-Up Items" }
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*📊 팀 보고서 요약*\n${report}` }
      },
      { type: "divider" },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*✅ Follow-Up Items*\n${followUp}` + (dueDate ? `\n\n*🗓 마감일:* ${dueDate}` : "")
        }
      },
      { type: "divider" },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: { type: "plain_text", text: "✓ 승인하기" },
            style: "primary",
            value: JSON.stringify({
              action: "approve",
              reportId: $json.reportId,
              dueDate: dueDate
            }),
            action_id: "approve_report"
          },
          {
            type: "button",
            text: { type: "plain_text", text: "✎ 수정 요청" },
            style: "danger",
            value: JSON.stringify({
              action: "request_changes",
              reportId: $json.reportId
            }),
            action_id: "request_changes"
          }
        ]
      }
    ];
  
    return {
      ...$json,
      channel: "approvals",
      text: "DocFlow AI의 보고가 도착했습니다!",
      blocks: blocks
    };
  };
  