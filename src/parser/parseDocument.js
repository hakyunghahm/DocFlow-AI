const parseDocument = ($json) => {
    const data = $json;
    const rawHtml = data.content?.html || "";
  
    function normalizeText(str) {
      return String(str || "")
        .replace(/\r\n|\n|\t/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
  
    function extractTablesFromHtml(html) {
      const tables = [];
      const regex = /<table[^>]*>(.*?)<\/table>/gms;
      let match;
      while ((match = regex.exec(html)) !== null) {
        tables.push(match[0]);
      }
      return tables;
    }
  
    function parseTable(tableHtml) {
      const rows = [];
      const rowRegex = /<tr[^>]*>(.*?)<\/tr>/gms;
      const cellRegex = /<t[dh][^>]*>(.*?)<\/t[dh]>/gms;
      let rowMatch;
  
      while ((rowMatch = rowRegex.exec(tableHtml)) !== null) {
        const rowHtml = rowMatch[1];
        const cells = [];
        let cellMatch;
        while ((cellMatch = cellRegex.exec(rowHtml)) !== null) {
          const cellText = normalizeText(cellMatch[1].replace(/<[^>]+>/g, ""));
          cells.push(cellText);
        }
        if (cells.length > 0) rows.push(cells);
      }
      return rows;
    }
  
    function extractMetaFromTables(tables) {
      const meta = {
        member_name: null,
        project: null,
        period: null,
      };
  
      for (const tableHtml of tables) {
        const rows = parseTable(tableHtml);
        for (const row of rows) {
          const [key, value] = row;
          if (!key || !value) continue;
  
          if (/이름/.test(key)) meta.member_name = value;
          if (/프로젝트/.test(key)) meta.project = value;
          if (/기간/.test(key)) meta.period = value;
        }
      }
      return meta;
    }
  
    function parseTasksFromTables(tables) {
      const tasks = [];
      for (const tableHtml of tables) {
        const rows = parseTable(tableHtml);
        if (rows.length < 2) continue;
  
        const headers = rows[0];
        const idxTask = headers.findIndex(h => /업무|task/i.test(h));
        const idxProg = headers.findIndex(h => /진행률|progress/i.test(h));
  
        if (idxTask === -1 || idxProg === -1) continue;
  
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          const title = normalizeText(row[idxTask]);
          const progRaw = normalizeText(row[idxProg]);
          const m = progRaw.match(/(\d+(\.\d+)?)/);
          const progress = m ? Number(m[1]) : null;
  
          if (title) tasks.push({ title, progress, description: null });
        }
      }
      return tasks;
    }
  
    function extractSingleColumnSection(tables, keyword) {
      const result = [];
      for (const tableHtml of tables) {
        const rows = parseTable(tableHtml);
        if (rows.length === 0 || rows[0].length !== 1) continue;
  
        const header = rows[0][0];
        if (!header.includes(keyword)) continue;
  
        for (let i = 1; i < rows.length; i++) {
          const line = rows[i][0];
          if (line) result.push(line);
        }
      }
      return result;
    }
  
    const tables = extractTablesFromHtml(rawHtml);
    const meta = extractMetaFromTables(tables);
    const tasks = parseTasksFromTables(tables);
    const issues = extractSingleColumnSection(tables, "이슈");
    const next_week_plan = extractSingleColumnSection(tables, "다음 주 계획");
    const requests = extractSingleColumnSection(tables, "요청");
  
    let parse_status = "success";
    const errors = [];
  
    if (!tasks.length) {
      parse_status = "partial";
      errors.push("NO_TASK_TABLE");
    }
    if (!issues.length) errors.push("NO_ISSUES_SECTION");
    if (!next_week_plan.length) errors.push("NO_PLAN_SECTION");
    if (!requests.length) errors.push("NO_REQUESTS_SECTION");
  
    return {
      meta,
      tasks,
      issues: issues.map(i => ({ content: i })),
      next_week_plan,
      requests,
      raw_text: normalizeText(rawHtml.replace(/<[^>]+>/g, "")),
      parse_status,
      errors,
    };
  };
  
  module.exports = parseDocument;
  