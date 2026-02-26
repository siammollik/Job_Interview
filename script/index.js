let currentTab = "all";
const tabActive = ['bg-blue-700', 'text-white'];
const tabInActive = ['bg-gray-200', 'text-black'];

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("reject-container");
const emptyState = document.getElementById("empty");


function toggle(tab) {
    console.log(tab);
    const tabs = ["all", "interview", "rejected"]

    for (const t of tabs) {
        const tabName = document.getElementById("tab-" + t);
        if (t === tab) {
            tabName.classList.remove(...tabInActive);
            tabName.classList.add(...tabActive);
        }
        else {
            tabName.classList.remove(...tabActive);
            tabName.classList.add(...tabInActive);
        }
    }

    const pages = [allContainer, interviewContainer, rejectedContainer];
    for (const section of pages) {
        section.classList.add("hidden")
    }

    emptyState.classList.add("hidden");


    if (tab === "all") {
        allContainer.classList.remove("hidden");
        if (allContainer.children.length < 1) {
            emptyState.classList.remove("hidden")
        }

    }
    else if (tab === "interview") {
        interviewContainer.classList.remove("hidden");
        if (interviewContainer.children.length < 2) {
            emptyState.classList.remove("hidden")
        }

    }
    else {
        rejectedContainer.classList.remove("hidden");
        if (rejectedContainer.children.length < 2) {
            emptyState.classList.remove("hidden")
        }
    }
}

// count update
const totalCount = document.getElementById("total-count");
// const totalCount = totalCounts(Number"0");
const totalInterview = document.getElementById("interview-count");
const totalReject = document.getElementById("reject-count");

toggle(currentTab);

document.getElementById("job-container").addEventListener('click', function (event) {
    const clickElement = event.target;
    const cardNode = clickElement.parentNode.parentNode.parentNode;
    const parent = cardNode.parentNode;
    const status = cardNode.querySelector(".badge")

    if (clickElement.classList.contains("interview")) {
        status.innerText = "Interview"
        interviewContainer.appendChild(cardNode);
    }
    updateTotal();

    if (clickElement.classList.contains("rejected")) {
        status.innerText = "Rejected"
        rejectedContainer.appendChild(cardNode);
    }
    updateTotal();

    if (clickElement.classList.contains("delete")) {
        parent.removeChild(cardNode)
        // console.log("delete Clicked")
    }
    updateTotal();

})

function updateTotal() {
    totalCount.innerText = allContainer.children.length;
    totalInterview.innerText = interviewContainer.children.length;
    totalReject.innerText = rejectedContainer.children.length;
}
updateTotal();

