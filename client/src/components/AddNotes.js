import React from "react";
import { useRef, useEffect } from "react";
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

  // Inside your AddNotes component, right below your existing useState for `note`:
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const baseDescriptionRef = useRef("");

  // Stop mic automatically if the user leaves the page
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice typing is not supported in this browser. Please use Chrome or Edge.",
      );
      return;
    }

    // Stop if already listening
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true; // Keeps listening until you stop it
    recognition.interimResults = true; // Shows words live as you speak
    recognition.lang = "en-IN"; // Change to "en-US" or "hi-IN" if needed

    // Save whatever is already typed so voice text appends to it
    baseDescriptionRef.current = note.description;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      const prefix = baseDescriptionRef.current
        ? baseDescriptionRef.current.trim() + " "
        : "";

      setNote((prevNote) => ({
        ...prevNote,
        description: prefix + transcript,
      }));
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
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

            {/* Description with Live Voice Input */}
            <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <label
            htmlFor="description"
            className="form-label fw-semibold small text-secondary mb-0"
          >
            Description
          </label>

          <button
            type="button"
            onClick={toggleListening}
            className={`btn btn-sm rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-2 ${
              isListening ? "btn-danger shadow-sm" : "btn-outline-secondary"
            }`}
          >
            <i
              className={`fas ${isListening ? "fa-stop-circle" : "fa-microphone"}`}
            ></i>
            {isListening ? "Listening... (Click to Stop)" : "Speak to Type"}
          </button>
        </div>

        <textarea
          className={`form-control fs-6 rounded-3 ${
            isListening ? "border-danger shadow-sm" : ""
          }`}
          id="description"
          name="description"
          rows="3"
          value={note.description}
          onChange={onChange}
          placeholder={
            isListening
              ? "Listening... start speaking now"
              : "Write your note here (minimum 5 characters)..."
          }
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
