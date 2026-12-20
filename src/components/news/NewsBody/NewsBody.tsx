import './NewsBody.css';

export function NewsBody({ summary }: { summary: string }) {
  const paragraphs = summary.trim().split(/\r?\n\s*\r?\n/);
  return (
    <div className="news-body">
      {paragraphs.map((p, i) => (
        <p key={i}>{p.trim()}</p>
      ))}
    </div>
  );
}
