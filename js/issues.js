// 1️⃣ Variables
let allIssues = [];
const container = document.getElementById("issues-container");
const issueCount = document.getElementById("issue-count");
const spinner = document.getElementById("spinner");

// 2️⃣ Load All Issues
const loadIssues = () => {
  spinner.classList.remove("hidden");
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then(res => res.json())
    .then(data => {
      allIssues = data.data;
      showAll(); // ডিফল্ট সব issues দেখাবে
      spinner.classList.add("hidden");
    })
    .catch(err => {
      console.error(err);
      spinner.classList.add("hidden");
    });
};
loadIssues();

// 3️⃣ Display Cards
const displayIssues = (issues) => {
  container.innerHTML = "";
  issueCount.innerText = issues.length;

  issues.forEach(issue => {
    const div = document.createElement("div");
    const borderColor = issue.status === "open" ? "border-green-500" : "border-purple-500";

    div.className = `bg-white p-5 rounded shadow border-t-4 ${borderColor} cursor-pointer`;

    div.innerHTML = `
      <h3 class="font-bold text-lg mb-2">${issue.title}</h3>
      <p class="text-sm text-gray-500">${issue.description}</p>
      <div class="mt-3 text-sm">
        <p>Author: ${issue.author}</p>
        <p>Category: ${issue.category}</p>
        <p>Priority: ${issue.priority}</p>
        <p>Label: ${issue.label}</p>
        <p>Created: ${issue.createdAt}</p>
      </div>
    `;

    // Modal on click
    div.addEventListener("click", () => loadSingleIssue(issue.id));

    container.appendChild(div);
  });
};

// 4️⃣ Filter / Active Button
const setActiveBtn = (btnId) => {
  document.querySelectorAll(".tab-btn").forEach(btn => {
      // সব button reset: grey background + black text
      btn.classList.remove("bg-blue-600","text-white");
      btn.classList.add("bg-gray-200","text-black");
  });

  // click করা button: blue background + white text
  const activeBtn = document.getElementById(btnId);
  activeBtn.classList.remove("bg-gray-200","text-black");
  activeBtn.classList.add("bg-blue-600","text-white");
};



const showAll = () => {
  setActiveBtn("allBtn");
  displayIssues(allIssues);
};

const showOpen = () => {
  setActiveBtn("openBtn");
  displayIssues(allIssues.filter(issue => issue.status === "open"));
};

const showClosed = () => {
  setActiveBtn("closedBtn");
  displayIssues(allIssues.filter(issue => issue.status === "closed"));
};

// Connect buttons with filterIssues
const filterIssues = (type) => {
  if(type === "all") showAll();
  else if(type === "open") showOpen();
  else if(type === "closed") showClosed();
};

// 5️⃣ Search
const searchIssue = () => {
  const text = document.getElementById("search-input").value.trim();
  if(!text) { displayIssues(allIssues); return; }

  spinner.classList.remove("hidden");
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)
    .then(res => res.json())
    .then(data => {
      displayIssues(data.data);
      spinner.classList.add("hidden");
    })
    .catch(err => {
      console.error(err);
      spinner.classList.add("hidden");
    });
};


const loadSingleIssue = (id) => {
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)
    .then(res => res.json())
    .then(data => {
      const issue = data.data;

      // Modal content
      document.getElementById("modal-title").innerText = issue.title;
      document.getElementById("modal-desc").innerText = issue.description;
      document.getElementById("modal-status").innerText = issue.status;
      document.getElementById("modal-date").innerText = issue.createdBy + " • " + issue.createdAt;
      document.getElementById("modal-assignee").innerText = issue.assignee;
      document.getElementById("modal-priority").innerText = issue.priority;
      document.getElementById("modal-label1").innerText = issue.labels[0] || "";
      document.getElementById("modal-label2").innerText = issue.labels[1] || "";

      // Show modal
      document.getElementById("modal").classList.remove("hidden");
      document.getElementById("modal").classList.add("flex");
    })
    .catch(err => console.log(err));
};

const closeModal = () => {
  document.getElementById("modal").classList.add("hidden");
};