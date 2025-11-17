module.exports = function formatSuccessSummary(item) {
    const filename = item.json?.filename || item.binary?.data?.fileName;
    const content = item.json?.content || "내용 없음";
  
    return {
      success: true,
      filename: filename || null, 
      summary: { content },
      reportText: filename
        ? `✅ [${filename}] 요약 성공:\n${content}`
        : `✅ 요약 성공:\n${content}`
    };
  };