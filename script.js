function highlightCurrentLecture() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;

  const currentDayIndex = now.getDay(); // Sunday = 0, Monday = 1, ..., Friday = 5

  // Only highlight Monday to Friday (1–5)
  if (currentDayIndex < 1 || currentDayIndex > 5) return;

  const rows = document.querySelectorAll('table tr');

  rows.forEach((row, rowIndex) => {
    const cells = row.querySelectorAll('td');

    // Skip header row and time label column
    if (rowIndex === 0 || cells.length < 6) return;

    const timeCell = cells[0];
    const timeRange = timeCell.getAttribute('data-time');
    if (!timeRange) return;

    const [start, end] = timeRange.split('-');
    const [startHour, startMin] = start.split(':').map(Number);
    const [endHour, endMin] = end.split(':').map(Number);

    const startInMinutes = startHour * 60 + startMin;
    const endInMinutes = endHour * 60 + endMin;

    // Remove previous highlights
    for (let i = 1; i <= 5; i++) {
      cells[i].classList.remove('highlight');
      cells[i].removeAttribute('title');
    }

    // Highlight the cell for the current weekday if time matches
    if (currentTimeInMinutes >= startInMinutes && currentTimeInMinutes < endInMinutes) {
      const targetCell = cells[currentDayIndex];
      targetCell.classList.add('highlight');
      targetCell.setAttribute('title', `Now: ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}`);
    }
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const cells = document.querySelectorAll("td[title]");

  cells.forEach(cell => {
    cell.addEventListener("click", () => {
      const subject = cell.textContent.trim();
      const location = cell.getAttribute("title");
      const time = cell.getAttribute("data-time");
      const lecturer = cell.getAttribute("data-lecturer") || "Lecturer not listed";

      showModal(subject, location, time, lecturer);
    });
  });
});
function showModal(subject, location, time, lecturer) {
    const existing = document.querySelector(".info-modal");
    if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.className = "info-modal";

  const nonAcademicSubjects = ["Breakfast", "Lunch", "Supper"];
  let modalHTML = `
    <div class="modal-content">
      <h3>${subject}</h3>
      <p><strong>Location:</strong>${location}</p>
      <p><strong>Time:</strong>${time}</p>
      `;

    if(!nonAcademicSubjects.includes(subject)){
      modalHTML +=`
      <p><strong>Lecturer:</strong>${lecturer}</p>
      <label for="assignmentBox"</strong></label>
      <textarea id="assignmentBox" rows="4" placeholder="Assignments"></textarea>
      <button id="saveAssignment">Save</button>`;
    }
    modalHTML+= `
    <button onclick="this.parentElement.parentElement.remove()">Close</button>
    </div>
    `;
    modal.innerHTML = modalHTML;
    document.body.appendChild(modal);

    if (!nonAcademicSubjects.includes(subject)){
      const assignmentBox = modal.querySelector("#assignmentBox");
      const saveBtn = modal.querySelector("#saveAssignment");
      const savedAssignment = localStorage.getItem(`assignment-${subject}`);
      if (savedAssignment) assignmentBox.value = savedAssignment;

      saveBtn.addEventListener("click", () => {
        const assignmentText = assignmentBox.value.trim();
        localStorage.setItem(`assignment-${subject}`, assignmentText);
        alert("Assignment saved!");
      })
    }

}