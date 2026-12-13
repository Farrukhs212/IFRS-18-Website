import { sources, type SourceId } from "@/lib/sources";

// Shows a small "Source:" line with links to the IFRS Foundation page(s) a fact came from.
export default function Source({ ids }: { ids: SourceId[] }) {
  return (
    <p className="source">
      Source:{" "}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && "; "}
          <a href={sources[id].url} target="_blank" rel="noopener noreferrer">
            {sources[id].title}
          </a>
        </span>
      ))}
    </p>
  );
}
