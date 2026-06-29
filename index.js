let myLeads = [];

const inputEl = document.getElementById("input-el");
const ulEl = document.getElementById("ul-el");
const saveBtn = document.getElementById("input-btn");
const saveTabBtn = document.getElementById("savetab-btn");
const undoBtn = document.getElementById("clear-btn");
const deleteAllBtn = document.getElementById("deleteall-btn");

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage;
    renderLeads(myLeads);
}

// Render Function
function renderLeads(leads) {
    let listItems = "";
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' rel='noopener noreferrer' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `;
    }
    ulEl.innerHTML = listItems;
}

// Save Manual Input
saveBtn.addEventListener("click", function() {
    if (inputEl.value.trim() !== "") {
        myLeads.push(inputEl.value.trim());
        inputEl.value = "";
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        renderLeads(myLeads);
    }
});

// Save Current Chrome Tab
saveTabBtn.addEventListener("click", function() {
    // Chrome API to grab the currently active tab in the current window
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (tabs[0]?.url) {
            myLeads.push(tabs[0].url);
            localStorage.setItem("myLeads", JSON.stringify(myLeads));
            renderLeads(myLeads);
        }
    });
});

// Undo (Remove Last Item)
undoBtn.addEventListener("click", function() {
    if (myLeads.length > 0) {
        myLeads.pop();
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        renderLeads(myLeads);
    }
});

// Delete All Items (with a safety prompt)
deleteAllBtn.addEventListener("dblclick", function() {
    // Double click to confirm deletion
    localStorage.clear();
    myLeads = [];
    renderLeads(myLeads);
});

// Change to single click with confirmation for better UX
deleteAllBtn.addEventListener("click", function() {
    if (myLeads.length > 0 && confirm("Are you sure you want to delete all saved links?")) {
        localStorage.clear();
        myLeads = [];
        renderLeads(myLeads);
    }
});