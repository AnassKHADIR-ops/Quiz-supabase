import React, { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

function renderKatex(tex, displayMode) {
  try {
    return katex.renderToString(String(tex || "").trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

function renderInline(text, keyPrefix) {
  const nodes = [];
  const tokenRegex =
    /(\$(?!\$)(?:\\.|[^$\n])+?\$|\\\((?:\\.|[^)\n])+?\\\)|`[^`\n]+`|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|\*\*[^*\n]+?\*\*|\*[^*\n]+?\*)/g;

  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith("$") && token.endsWith("$")) {
      nodes.push(
        <span
          key={key}
          className="ak-ai-math-inline"
          dangerouslySetInnerHTML={{ __html: renderKatex(token.slice(1, -1), false) }}
        />
      );
    } else if (token.startsWith("\\(") && token.endsWith("\\)")) {
      nodes.push(
        <span
          key={key}
          className="ak-ai-math-inline"
          dangerouslySetInnerHTML={{ __html: renderKatex(token.slice(2, -2), false) }}
        />
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code key={key} className="ak-ai-code-inline">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)$/);
      if (m) {
        const [, label, href] = m;
        const isExt = href.startsWith("http");
        nodes.push(
          <a
            key={key}
            href={href}
            target={isExt ? "_blank" : undefined}
            rel={isExt ? "noopener noreferrer" : undefined}
            className="ak-ai-md-link"
          >
            {label}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), `${key}-b`)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), `${key}-i`)}</em>);
    } else {
      nodes.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function parseBlocks(raw) {
  const blocks = [];
  const lines = String(raw || "").replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", code: codeLines.join("\n") });
      continue;
    }

    if (trimmed.startsWith("$$")) {
      if (trimmed.length > 4 && trimmed.endsWith("$$")) {
        blocks.push({ type: "math", tex: trimmed.slice(2, -2) });
        i++;
        continue;
      }
      const mathLines = [];
      const firstRest = trimmed.slice(2).trim();
      if (firstRest) mathLines.push(firstRest);
      i++;
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.endsWith("$$")) {
          const before = cur.slice(0, -2).trim();
          if (before) mathLines.push(before);
          i++;
          break;
        }
        mathLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "math", tex: mathLines.join("\n") });
      continue;
    }

    if (trimmed.startsWith("\\[")) {
      if (trimmed.length > 4 && trimmed.endsWith("\\]")) {
        blocks.push({ type: "math", tex: trimmed.slice(2, -2) });
        i++;
        continue;
      }
      const mathLines = [];
      const firstRest = trimmed.slice(2).trim();
      if (firstRest) mathLines.push(firstRest);
      i++;
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.endsWith("\\]")) {
          const before = cur.slice(0, -2).trim();
          if (before) mathLines.push(before);
          i++;
          break;
        }
        mathLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "math", tex: mathLines.join("\n") });
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      blocks.push({ type: "heading", level: hMatch[1].length, text: hMatch[2] });
      i++;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "quote", lines: qLines });
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("$$") &&
      !lines[i].trim().startsWith("\\[") &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i]);
      i++;
    }
    if (pLines.length > 0) blocks.push({ type: "p", lines: pLines });
    else i++;
  }

  return blocks;
}

export default function MathMarkdown({ content }) {
  const blocks = useMemo(() => parseBlocks(content), [content]);

  return (
    <div className="ak-ai-md">
      {blocks.map((block, bIdx) => {
        const key = `b-${bIdx}`;
        switch (block.type) {
          case "math":
            return (
              <div
                key={key}
                className="ak-ai-math-block"
                dangerouslySetInnerHTML={{ __html: renderKatex(block.tex, true) }}
              />
            );
          case "code":
            return (
              <pre key={key} className="ak-ai-code-block">
                <code>{block.code}</code>
              </pre>
            );
          case "heading":
            return (
              <div key={key} className={`ak-ai-md-h ak-ai-md-h${Math.min(block.level, 3)}`}>
                {renderInline(block.text, key)}
              </div>
            );
          case "quote":
            return (
              <blockquote key={key} className="ak-ai-md-quote">
                {block.lines.map((l, idx) => (
                  <p key={`${key}-q-${idx}`}>{renderInline(l, `${key}-q-${idx}`)}</p>
                ))}
              </blockquote>
            );
          case "ul":
            return (
              <ul key={key} className="ak-ai-md-list">
                {block.items.map((item, idx) => (
                  <li key={`${key}-u-${idx}`}>{renderInline(item, `${key}-u-${idx}`)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key} className="ak-ai-md-list ak-ai-md-ol">
                {block.items.map((item, idx) => (
                  <li key={`${key}-o-${idx}`}>{renderInline(item, `${key}-o-${idx}`)}</li>
                ))}
              </ol>
            );
          case "hr":
            return <hr key={key} className="ak-ai-md-hr" />;
          default:
            return (
              <p key={key} className="ak-ai-md-p">
                {block.lines.map((l, idx) => (
                  <React.Fragment key={`${key}-l-${idx}`}>
                    {idx > 0 && <br />}
                    {renderInline(l, `${key}-l-${idx}`)}
                  </React.Fragment>
                ))}
              </p>
            );
        }
      })}
    </div>
  );
}
