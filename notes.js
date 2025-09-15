// ✅ PlanMate Notes - FINAL WORKING VERSION
let selectedFolder = "All Notes";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

// ✅ Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCGbCIfW2ZCJjaI_l49MjbgB6E8S36aIPU",
  authDomain: "planmate-60f1a.firebaseapp.com",
  projectId: "planmate-60f1a",
  storageBucket: "planmate-60f1a.appspot.com",
  messagingSenderId: "1073117154525",
  appId: "1:1073117154525:web:689743c16dda280d679f34",
  measurementId: "G-45N4XX0498"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ DOM Elements
const editor = document.getElementById("note-editor");
const filenameInput = document.getElementById("filename");
const notesList = document.getElementById("notes-list");
const toggle = document.getElementById("autosave-checkbox");
const saveStatus = document.createElement("div");
document.querySelector(".topbar").appendChild(saveStatus);
saveStatus.id = "save-status";

//Event Listner For SideBar
const categoryList = document.querySelectorAll("#category-list li");

categoryList.forEach(item => {
  item.addEventListener("click", () => {
    // Remove active class from all
    categoryList.forEach(li => li.classList.remove("active"));
    item.classList.add("active");

    selectedFolder = item.textContent.trim();
    loadNotes(searchInput.value);
  });
});


// new note
const newNoteBtn = document.getElementById("new-note");

newNoteBtn.addEventListener("click", () => {
  filenameInput.value = "";
  editor.innerHTML = "Start writing your note here...";
  editor.focus();
  showDialog("Ready to write a new note");
});

// ✅ Autosave Toggle
let autoSaveEnabled = toggle.checked;

// ✅ Toggle Behavior
toggle.addEventListener("change", () => {
  autoSaveEnabled = toggle.checked;
});

// ✅ Text Formatting Commands (Expose globally)
window.execCmd = function (cmd, arg = null) {
  editor.focus();
  document.execCommand(cmd, false, arg);
};

// ✅ Manual Save
document.getElementById("saveToFirebase").addEventListener("click", async () => {
  await saveNote(true);
});

// ✅ Save Note to Firestore
async function saveNote(isManual = false) {
  const title = filenameInput.value.trim() || "Untitled";
  const content = editor.innerHTML.trim();

  if (
    !content ||
    content === "Start writing your note here..." ||
    !content.replace(/<[^>]*>/g, '').trim()
  ) return;

  try {
    await addDoc(collection(db, "notes"), {
      title,
      content,
      folder: selectedFolder || "All Notes",
      createdAt: new Date()
    });

  if (isManual) {
    showDialog("✅ Note successfully saved to Firebase!");
  } else {
    showDialog("💾 Auto-saved to Firebase!");
  }

    // Clear editor after save (optional)
    filenameInput.value = "";
    editor.innerHTML = "Start writing your note here...";

    loadNotes(); // Reload notes
  } catch (err) {
    console.error("❌ Firebase Save Error:", err);
    alert("❌ Could not save to Firebase. Check console.");
  }
}

// ✅ Load Notes from Firestore
async function loadNotes(search = "") {
  notesList.innerHTML = "";
  try {
    const snapshot = await getDocs(collection(db, "notes"));
    let found = false;

    snapshot.forEach(docItem => {
      const note = docItem.data();
      const id = docItem.id;

      if (
        (note.title.toLowerCase().includes(search.toLowerCase()) || 
        note.content.toLowerCase().includes(search.toLowerCase())) &&
        (note.folder === selectedFolder || selectedFolder === "All Notes")

      ) {
        const li = document.createElement("li");
        li.innerHTML = `
          <span>${note.title}</span>
          <button class="delete-btn" onclick="deleteNoteFirebase('${id}')">
            <i class="fas fa-trash"></i>
          </button>
        `;

        li.addEventListener("click", (e) => {
          if (!e.target.closest("button")) {
            editor.innerHTML = note.content;
            filenameInput.value = note.title;
            saveStatus.textContent = "";
          }
        });

        notesList.appendChild(li);
        found = true;
      }
    });

    if (!found) {
      notesList.innerHTML = "<li style='opacity:0.6;'>No notes found</li>";
    }
  } catch (err) {
    console.error("❌ Load Notes Error:", err);
  }
}

// ✅ Delete Note Function
window.deleteNoteFirebase = async (id) => {
  if (!confirm("Are you sure you want to delete this note?")) return;
  try {
    await deleteDoc(doc(db, "notes", id));
    loadNotes();
  } catch (err) {
    console.error("❌ Delete Error:", err);
  }
};

// ✅ Autosave Every 3 Seconds
setInterval(() => {
  if (autoSaveEnabled) {
    saveNote(); // Save silently
  }
}, 3000);

// ✅ On Page Load
window.onload = () => {
  loadNotes();
  saveStatus.textContent = "";
};

function showDialog(message) {
  const dialog = document.createElement("div");
  dialog.textContent = message;
  dialog.style.position = "fixed";
  dialog.style.top = "20px";
  dialog.style.right = "20px";
  dialog.style.background = "#0f0c29";
  dialog.style.padding = "12px 20px";
  dialog.style.color = "#fff";
  dialog.style.fontWeight = "bold";
  dialog.style.borderRadius = "10px";
  dialog.style.boxShadow = "0 0 15px #FF204EAA";
  dialog.style.zIndex = "9999";
  dialog.style.transition = "all 0.3s ease";

  document.body.appendChild(dialog);

  setTimeout(() => {
    dialog.style.opacity = "0";
    dialog.style.transform = "translateY(-10px)";
  }, 2000);

  setTimeout(() => {
    dialog.remove();
  }, 2500);
}
