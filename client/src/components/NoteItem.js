import React from "react";
import { useContext } from "react";
import noteContext from "../context/noteContext";

const NoteItem = (props) => {
  const context = useContext(noteContext);
  const { deleteNotes } = context;
  const { note, updateNote } = props;

  return (
    <div className="col-md-6 col-lg-4 mb-4" key={note._id}>
      <div className="card h-100 border-0 shadow-sm rounded-4 bg-white">
        <div className="card-body d-flex flex-column p-4">
          {/* Header: Title + Action Icons */}
          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <h5 className="card-title fw-bold text-dark mb-0 text-break">
              {note.title}
            </h5>
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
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

          {/* Description */}
          <p className="card-text text-muted small flex-grow-1 mb-4">
            {note.description}
          </p>

          {/* Footer: Tag Pill */}
          <div className="pt-2 border-top border-light">
            <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3 py-2 fw-semibold">
              #{note.tag || "General"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};        

export default NoteItem;
