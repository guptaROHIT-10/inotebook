import React, { useContext, useEffect, useRef, useState } from "react";
import noteContext from "../context/noteContext";
import NoteItem from "./NoteItem";
import AddNotes from "./AddNotes";
import { useNavigate } from "react-router-dom";

const Notes = (props) => {
  const { notes, getNotes, editNotes } = useContext(noteContext);
  let history = useNavigate();

  useEffect(() => {
    if (!props.authChecked) {
      return;
    }
    if (props.isAuthenticated) {
      getNotes();
    } else {
      history("/Login");
    }
    // eslint-disable-next-line
  }, [props.authChecked, props.isAuthenticated, history]);

  const ref = useRef(null);
  const refClose = useRef(null);

  const [note, setNote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });

  const updateNote = (currentNote) => {
    console.log("upadte button clicked");
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag,
    });
    props.showAlert("success", "Successful Updated");
  };

  const handleClick = (e) => {
    console.log("clickhandle");
    editNotes(note.id, note.etitle, note.edescription, note.etag);
    refClose.current.click();
    setNote({ id: "", etitle: "", edescription: "", etag: "" });
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };
  return (
    <>
      <AddNotes />

      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Edit Note
      </button>
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-4">
            {/* Header */}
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

            {/* Body */}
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
                    rows="3"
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

            {/* Footer */}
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

      <div className="container row my-3">
        <h4>Your Notes: </h4>
        <div className="container">
          <small>{notes.length === 0 && "Sorry! No Notes To Display"}</small>
        </div>

        {Array.isArray(notes) &&
          notes.map((note) => {
            return (
              <NoteItem key={note._id} updateNote={updateNote} note={note} />
            );
          })}
      </div>
    </>
  );
};

export default Notes;
