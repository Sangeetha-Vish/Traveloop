import React, { useState } from "react";

const TripNotes = () => {
  const [tripName, setTripName] = useState("");
  const [stopName, setStopName] = useState("");
  const [noteText, setNoteText] = useState("");

  const [notes, setNotes] = useState([]);

  const [editingId, setEditingId] = useState(null);

  // Add or Update Note
  const saveNote = () => {
    if (
      !tripName.trim() ||
      !stopName.trim() ||
      !noteText.trim()
    ) {
      return;
    }

    // EDIT EXISTING NOTE
    if (editingId) {
      const updatedNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              tripName,
              stopName,
              noteText,
              timestamp: new Date().toLocaleString(),
            }
          : note
      );

      setNotes(updatedNotes);
      setEditingId(null);
    }

    // ADD NEW NOTE
    else {
      const newNote = {
        id: Date.now(),
        tripName,
        stopName,
        noteText,
        timestamp: new Date().toLocaleString(),
      };

      setNotes([newNote, ...notes]);
    }

    // Clear Inputs
    setTripName("");
    setStopName("");
    setNoteText("");
  };

  // Delete Note
  const deleteNote = (id) => {
    const filteredNotes = notes.filter(
      (note) => note.id !== id
    );

    setNotes(filteredNotes);
  };

  // Edit Note
  const editNote = (note) => {
    setTripName(note.tripName);
    setStopName(note.stopName);
    setNoteText(note.noteText);

    setEditingId(note.id);
  };

  return (
    <div className="min-h-screen bg-editorial-cream px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-5xl font-black tracking-tight text-editorial-ink">
            Trip Notes & Journal
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Save hotel details, reminders, local contacts,
            and day-wise travel notes.
          </p>
        </div>

        {/* Add/Edit Form */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-10">

          {/* Trip Name */}
          <input
            type="text"
            placeholder="Trip Name"
            value={tripName}
            onChange={(e) => setTripName(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-black"
          />

          {/* Stop Name */}
          <input
            type="text"
            placeholder="Stop / Day Name"
            value={stopName}
            onChange={(e) => setStopName(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-black"
          />

          {/* Note */}
          <textarea
            placeholder="Write your travel note..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-4 h-40 resize-none outline-none focus:ring-2 focus:ring-black"
          />

          {/* Save Button */}
          <button
            onClick={saveNote}
            className="mt-5 bg-black text-white px-8 py-3 rounded-xl hover:opacity-90 transition"
          >
            {editingId ? "Update Note" : "Save Note"}
          </button>
        </div>

        {/* Notes List */}
        <div className="space-y-6">

          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >

              {/* Top Row */}
              <div className="flex justify-between items-start mb-4">

                <div>
                  <h2 className="text-2xl font-bold text-editorial-ink">
                    {note.tripName}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {note.stopName}
                  </p>
                </div>

                <span className="text-sm text-gray-400">
                  {note.timestamp}
                </span>
              </div>

              {/* Note Text */}
              <p className="text-lg leading-relaxed text-gray-700">
                {note.noteText}
              </p>

              {/* Buttons */}
              <div className="flex gap-4 mt-6">

                <button
                  onClick={() => editNote(note)}
                  className="px-5 py-2 border border-black rounded-xl hover:bg-black hover:text-white transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(note.id)}
                  className="px-5 py-2 border border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default TripNotes;