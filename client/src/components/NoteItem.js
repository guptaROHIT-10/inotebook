import React, { useContext, useState } from "react";
import noteContext from "../context/noteContext";

const getTagStyle = (tag = "") => {
  const t = tag.toLowerCase();
  if (t === "work") return { badge: "bg-primary text-primary", border: "#0d6efd" };
  if (t === "story") return { badge: "bg-success text-success", border: "#198754" };
  if (t === "personal") return { badge: "bg-warning text-warning", border: "#ffc107" };
  return { badge: "bg-danger text-danger", border: "#dc3545" };
};

const formatDate = (rawDate) => {
  if (!rawDate) return "";
  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const NoteItem = ({ note, updateNote, onViewNote }) => {
  const { deleteNotes } = useContext(noteContext);
  const [copied, setCopied] = useState(false);

  const tagStyle = getTagStyle(note.tag);
  const isLong = note.description && note.description.length > 180;
  const formattedDate = formatDate(note.date || note.createdAt);

  const handleCopy = async () => {
    const textToCopy = `${note.title}\n\n${note.description}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy note:", err);
    }
  };

  return (
    <div className="col">
      <div
        className="card h-100 border-0 shadow-sm rounded-4 bg-white"
        style={{
          borderTop: `4px solid ${tagStyle.border}`,
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        <div className="card-body d-flex flex-column p-4">
          {/* Header: Title + Copy / Edit / Delete Icons */}
          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <h5
              className="card-title fw-bold text-dark mb-0 text-break"
              role="button"
              onClick={() => onViewNote(note)}
            >
              {note.title}
            </h5>
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              <i
                className={
                  copied
                    ? "fas fa-check text-success"
                    : "far fa-copy text-secondary"
                }
                role="button"
                title={copied ? "Copied!" : "Copy note"}
                onClick={handleCopy}
              ></i>
              <i
                className="far fa-edit text-secondary"
                role="button"
                title="Edit note"
                onClick={() => updateNote(note)}
              ></i>
              <i
                className="far fa-trash-alt text-danger"
                role="button"
                title="Delete note"
                onClick={() => deleteNotes(note._id)}
              ></i>
            </div>
          </div>

          {/* Clamped Description (Max 6 lines) */}
          <p
            className="card-text text-muted small mb-2"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 6,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              whiteSpace: "pre-line",
            }}
          >
            {note.description}
          </p>

          {isLong && (
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold align-self-start mb-3"
              onClick={() => onViewNote(note)}
            >
              Read full note →
            </button>
          )}

          {/* Footer: Tag Pill + Formatted Date */}
          <div className="mt-auto pt-2 border-top border-light d-flex justify-content-between align-items-center gap-2">
            <span
              className={`badge ${tagStyle.badge} bg-opacity-10 rounded-pill px-3 py-2 fw-semibold`}
            >
              #{note.tag || "General"}
            </span>
            {formattedDate && (
              <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                {formattedDate}
              </small>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;