import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
  
const host =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://inotebook-6wdb.vercel.app";

  const initialNotes = [];

  const [notes, setnotes] = useState(initialNotes);


  //get all Notes...
  const getNotes = async () => {
  const response = await fetch(`${host}/api/notes/fetchAllNotes`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log('Response status:', response.status);  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error:', errorText);
    return;
  }
  const json = await response.json();
  setnotes(json);
}




  //ADD A NOTES...
  const addNotes = async (title, description, tag) => {
    console.log("concainate a new note");
    const response = await fetch(`${host}/api/notes/addNotes`, {
      method: 'POST',
      credentials: "include",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, description, tag })
    });
    const note = await response.json();
    setnotes(notes.concat(note))
  }



  // DELETE A NOTES..
  const deleteNotes = async (id) => {
    alert("Confirm to Delete the Note");
    console.log("deleting Notes " + id);
    const response = await fetch(`${host}/api/notes/deleteNotes/${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const json = await response.json();
    setnotes(json);
    const newNotes = notes.filter((note) => { return note._id !== id });
    setnotes(newNotes);
  }



  // EDIT A NOTES
  const editNotes = async (id, title, description, tag) => {
    const response = await fetch(`${host}/api/notes/updateNotes/${id}`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description, tag }),

    });
    const json =await response.json();
    console.log(json);

    for (let index = 0; index < notes.length; index++) {
      const element = notes[index];
      if (element._id === id) {
        element.title = title;
        element.description = description;
        element.tag = tag;
      }
    }
  }

  return (
    <NoteContext.Provider value={{ notes, setnotes, addNotes, deleteNotes, editNotes, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};
export default NoteState;
