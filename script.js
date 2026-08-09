const records = {
  "201010114165": {
    name: "SHIVAM SHARMA",
    father: "NARENDRA KUMAR",
    course: "DIPLOMA (MECHANICAL ENGINEERING)",
    exam: "May-21",
    division: "FIRST"
  }
};

const input = document.getElementById("rollInput");
const btn = document.getElementById("searchBtn");
const result = document.getElementById("result");
const empty = document.getElementById("empty");
const message = document.getElementById("message");

function search() {
  const roll = input.value.trim();
  message.textContent = "";
  if (!roll) {
    message.textContent = "Please enter a roll number.";
    result.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  const data = records[roll];
  if (!data) {
    message.textContent = "No demo record found for this roll number.";
    result.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  document.getElementById("roll").textContent = roll;
  document.getElementById("name").textContent = data.name;
  document.getElementById("father").textContent = data.father;
  document.getElementById("course").textContent = data.course;
  document.getElementById("exam").textContent = data.exam;
  document.getElementById("division").textContent = data.division;

  result.classList.remove("hidden");
  empty.classList.add("hidden");
  result.scrollIntoView({behavior:"smooth", block:"start"});
}

btn.addEventListener("click", search);
input.addEventListener("keydown", e => { if (e.key === "Enter") search(); });
