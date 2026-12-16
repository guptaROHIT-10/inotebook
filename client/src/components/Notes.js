import React, { useContext, useEffect, useRef, useState } from "react";
import noteContext from "../context/noteContext";
import NoteItem from "./NoteItem";
import AddNotes from "./AddNotes";
import { useNavigate } from "react-router-dom";

const NoteSkeleton = () => (
  <div className="col">
    <div
      className="card h-100 border-0 shadow-sm rounded-4 bg-white"
      style={{ borderTop: "4px solid #e9ecef" }}
    >
      <div className="card-body d-flex flex-column p-4 placeholder-glow">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="placeholder col-6 rounded-2 py-2"></span>
          <span className="placeholder col-2 rounded-2"></span>
        </div>
        <p className="card-text mb-4">
          <span className="placeholder col-12 rounded-1 mb-1"></span>
          <span className="placeholder col-10 rounded-1 mb-1"></span>
          <span className="placeholder col-8 rounded-1"></span>
        </p>
        <div className="mt-auto pt-2 border-top border-light d-flex justify-content-between align-items-center">
          <span className="placeholder col-3 rounded-pill py-2"></span>
          <span className="placeholder col-3 rounded-1"></span>
        </div>
      </div>
    </div>
  </div>
);

const Notes = (props) => {
  const { notes, getNotes, editNotes, loading: contextLoading } = useContext(noteContext);
  let history = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [modalCopied, setModalCopied] = useState(false);

  useEffect(() => {
    if (!props.authChecked) {
      return;
    }
    if (props.isAuthenticated) {
      const fetchAll = async () => {
        setIsLoading(true);
        try {
          await getNotes();
        } finally {
          setIsLoading(false);
        }
      };
      fetchAll();
    } else {
      history("/Login");
    }
    // eslint-disable-next-line
  }, [props.authChecked, props.isAuthenticated, history]);

  const showSkeletons =
    typeof contextLoading === "boolean" ? contextLoading : isLoading;

  const ref = useRef(null);
  const refClose = useRef(null);

  const [note, setNote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });

  const [viewNote, setViewNote] = useState(null);

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag,
    });
  };

  const handleClick = () => {
    editNotes(note.id, note.etitle, note.edescription, note.etag);
    refClose.current.click();
    setNote({ id: "", etitle: "", edescription: "", etag: "" });
    if (props.showAlert) {
      props.showAlert("success", "Successfully Updated");
    }
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleModalCopy = async () => {
    if (!viewNote) return;
    try {
      await navigator.clipboard.writeText(
        `${viewNote.title}\n\n${viewNote.description}`
      );
      setModalCopied(true);
      setTimeout(() => setModalCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy note:", err);
    }
  };

  return (
    <>
      <AddNotes />

      {/* Hidden Trigger for Edit Modal */}
      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Edit Note
      </button>

      {/* Edit Note Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-4">
            <div className="modal-header border-0 px-4 pt-4 pb-2">
              <div>
                <h5
                  className="modal-title fw-bold text-dark mb-0"
                  id="exampleModalLabel"
                >
                  Edit Note
                </h5>
                <p className="text-muted small mb-0">
                  Update the details of your note below
                </p>
              </div>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body px-4 py-3">
              <form>
                <div className="mb-3">
                  <label
                    htmlFor="etitle"
                    className="form-label fw-semibold small text-secondary"
                  >
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg fs-6 rounded-3"
                    placeholder="Enter title"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={onChange}
                  />
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="edescription"
                    className="form-label fw-semibold small text-secondary"
                  >
                    Description
                  </label>
                  <textarea
                    className="form-control fs-6 rounded-3"
                    placeholder="Min length should be 5"
                    id="edescription"
                    name="edescription"
                    rows="4"
                    value={note.edescription}
                    onChange={onChange}
                  />
                </div>

                <div className="mb-2">
                  <label
                    htmlFor="etag"
                    className="form-label fw-semibold small text-secondary"
                  >
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg fs-6 rounded-3"
                    placeholder="e.g., Personal, Work"
                    id="etag"
                    name="etag"
                    value={note.etag}
                    onChange={onChange}
                  />
                </div>
              </form>
            </div>

            <div className="modal-footer border-0 px-4 pb-4 pt-2 gap-2">
              <button
                ref={refClose}
                type="button"
                className="btn btn-light text-secondary fw-semibold rounded-3 px-3"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger fw-semibold rounded-3 px-4 shadow-sm"
                onClick={handleClick}
              >
                Update Note
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Note Reader Modal */}
      {viewNote && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setViewNote(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-0 px-4 pt-4">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3 py-1">
                      #{viewNote.tag || "General"}
                    </span>
                    {(viewNote.date || viewNote.createdAt) && (
                      <small className="text-muted">
                        {new Date(
                          viewNote.date || viewNote.createdAt
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </small>
                    )}
                  </div>
                  <h4 className="modal-title fw-bold">{viewNote.title}</h4>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-light btn-sm rounded-3 text-secondary fw-semibold"
                    onClick={handleModalCopy}
                  >
                    <i
                      className={
                        modalCopied
                          ? "fas fa-check text-success me-1"
                          : "far fa-copy me-1"
                      }
                    ></i>
                    {modalCopied ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setViewNote(null)}
                  ></button>
                </div>
              </div>
              <div className="modal-body px-4 pb-4">
                <p
                  className="text-secondary mb-0"
                  style={{ whiteSpace: "pre-line", lineHeight: 1.7 }}
                >
                  {viewNote.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3-Column Balanced Notes Grid */}
      <div className="container my-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <h4 className="fw-bold mb-0">Your Notes:</h4>
          {!showSkeletons && (
            <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3 py-1">
              {notes.length}
            </span>
          )}
        </div>

        {showSkeletons ? (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <NoteSkeleton key={n} />
            ))}
          </div>
        ) : notes.length === 0 ? (
          <p className="text-muted small">Sorry! No Notes To Display</p>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {Array.isArray(notes) &&
              [...notes].reverse().map((note) => (
                <NoteItem
                  key={note._id}
                  updateNote={updateNote}
                  onViewNote={setViewNote}
                  note={note}
                />
              ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Notes;