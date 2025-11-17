module.exports = function formatFailureSummary(item) {
    const filename = item.json?.filename || item.binary?.data?.fileName;
    const errorMessage = item.json?.error || "요약 생성 실패";
  
    return {
      success: false,
      summary: null,
      error: errorMessage,
      filename: filename || null,
      raw: item.json || null,
      reportText: filename
        ? `❌ [${filename}] 요약 실패: ${errorMessage}`
        : `❌ 요약 실패: ${errorMessage}`
    };
  };
  