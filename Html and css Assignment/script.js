document.getElementById("timetable-btn").onclick = function (event) {
  event.preventDefault(); // prevent default anchor navigation
  const timetableSection = document.getElementById("timetable-section");
  if (timetableSection.style.display === "none") {
    timetableSection.style.display = "block";
  } else {
    timetableSection.style.display = "none";
  }
  window.location.hash = "timetable-section";
};
