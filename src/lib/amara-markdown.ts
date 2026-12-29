export function normalizeAmaraMarkdown(value: string): string {
  const lines = value.replace(/\r\n?/g, "\n").split("\n");
  const result: string[] = [];
  let fence: string | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);

    if (marker) {
      if (!fence) {
        fence = marker[1];
      } else if (
        marker[1][0] === fence[0] &&
        marker[1].length >= fence.length &&
        line.slice(marker[0].length).trim() === ""
      ) {
        fence = null;
      }
      result.push(line);
      continue;
    }

    if (fence) {
      result.push(line);
      continue;
    }

    // Repair isolated bullet symbols without removing bold Markdown.
    if (/^\s*[*•]\s*$/.test(line)) {
      const next = lines[i + 1];

      if (
        next?.trim() &&
        !/^\s*(?:[-+*]\s|•|#{1,6}\s|\d+[.)]\s|`{3,}|~{3,})/.test(next)
      ) {
        result.push("- " + next.trim());
        i++;
      }
      continue;
    }

    // Convert Unicode bullet markers into standard Markdown lists.
    result.push(line.replace(/^(\s*)•\s*/, "$1- "));
  }

  return result.join("\n").trim();
}
