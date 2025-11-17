module.exports = function extractMetadataFromLLM($input, $) {
  const reportItem = $('팀 보고서 생성').first();
  const followUpItem = $input.first();

  let reportContent = 
    reportItem?.choices?.[0]?.message?.content ||
    reportItem?.json?.choices?.[0]?.message?.content ||
    reportItem?.json?.response?.choices?.[0]?.message?.content ||
    reportItem?.response?.choices?.[0]?.message?.content ||
    reportItem?.json?.content ||
    reportItem?.content;

  let followUpContent = 
    followUpItem?.choices?.[0]?.message?.content ||
    followUpItem?.json?.choices?.[0]?.message?.content ||
    followUpItem?.json?.response?.choices?.[0]?.message?.content ||
    followUpItem?.response?.choices?.[0]?.message?.content ||
    followUpItem?.json?.content ||
    followUpItem?.content;

  if (reportContent !== '보고서를 생성할 수 없습니다.') {
    reportContent = reportContent.replace(/\\n/g, '\n');  
    reportContent = reportContent.replace(/\[([^\]]+)\]/g, '*$1*');
  }
  if (followUpContent !== 'Follow-up 항목을 생성할 수 없습니다.') {
    followUpContent = followUpContent.replace(/\\n/g, '\n');
  }

  let dueDate = null;

  const isoMatch = followUpContent.match(/(\d{4})[-.](\d{1,2})[-.](\d{1,2})/);
  if (isoMatch) {
    const [_, y, m, d] = isoMatch;
    dueDate = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  if (!dueDate) {
    const krMatch = followUpContent.match(/(\d{1,2})월\s*(\d{1,2})일/);
    if (krMatch) {
      const today = new Date();
      const y = today.getFullYear();
      const m = krMatch[1].padStart(2, '0');
      const d = krMatch[2].padStart(2, '0');
      dueDate = `${y}-${m}-${d}`;
    }
  }

  return [{
    report: reportContent.trim(),
    followUp: followUpContent.trim(),
    timestamp: new Date().toISOString(),
    reportId: new Date().toISOString(),
    reportLength: reportContent.trim().length,
    followUpLength: followUpContent.trim().length,
    dueDate
  }];
};
