import React from "react";
import noteContext from "../context/noteContext";
import { useContext, useState } from "react";

const AddNotes = (props) => {
  const context = useContext(noteContext);
  const { addNotes } = context;

  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleClick = (e) => {
    e.preventDefault();
    addNotes(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "" });
    if (note.description.length < 5) {
      alert("plesae give correct data");
    }
    // props.showAlert("success", "Successful Added");
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <div className="container my-4">
        <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 bg-white">
          {/* Header */}
          <div className="mb-4">
            <h3 className="fw-bold text-dark mb-1">Add a New Note</h3>
            <p className="text-muted small mb-0">
              Capture your thoughts, tasks, or ideas in your vault
            </p>
          </div>

          <form>
            {/* Title & Tag Side-by-Side */}
            <div className="row g-3 mb-3">
              <div className="col-md-8">
                <label
                  htmlFor="title"
                  className="form-label fw-semibold small text-secondary"
                >
                  Title
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg fs-6 rounded-3"
                  id="title"
                  name="title"
                  value={note.title}
                  onChange={onChange}
                  placeholder="e.g., Project ideas, Meeting notes..."
                />
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="tag"
                  className="form-label fw-semibold small text-secondary"
                >
                  Tag
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg fs-6 rounded-3"
                  id="tag"
                  name="tag"
                  value={note.tag}
                  onChange={onChange}
                  placeholder="e.g., Personal, Work"
                />
              </div>
            </div>

            {/* Description as Textarea */}
            <div className="mb-4">
              <label
                htmlFor="description"
                className="form-label fw-semibold small text-secondary"
              >
                Description
              </label>
              <textarea
                className="form-control fs-6 rounded-3"
                id="description"
                name="description"
                rows="3"
                value={note.description}
                onChange={onChange}
                placeholder="Write your note here (minimum 5 characters)..."
              />
            </div>

            {/* Submit Button */}
            <div className="d-flex justify-content-end">
              <button
                type="submit"
                className="btn btn-danger px-4 py-2 rounded-3 fw-semibold shadow-sm"
                onClick={handleClick}
              >
                + Add Note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNotes;
