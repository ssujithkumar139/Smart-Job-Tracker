const jobform = document.getElementById("job-form");

const companyInput = document.getElementById("company-name");
const roleInput = document.getElementById("job-role");
const dateInput = document.getElementById("application-date");
const statusInput = document.getElementById("job-status");

const jobList = document.getElementById("job-list");

const totalApplications = document.getElementById("total-applications");
const totalInterviews = document.getElementById("total-interviews");
const totalSelected = document.getElementById("total-selected");
const totalRejected = document.getElementById("total-rejected");

const searchInput = document.getElementById("search");

let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

let totalApplicationsCount = 0;
let interviewCount = 0;
let selectedCount = 0;
let rejectedCount = 0;

function updateCounters() {

    totalApplicationsCount = jobs.length;

    interviewCount = jobs.filter(
        job => job.status === "Interview"
    ).length;

    selectedCount = jobs.filter(
        job => job.status === "Selected"
    ).length;

    rejectedCount = jobs.filter(
        job => job.status === "Rejected"
    ).length;

    totalApplications.textContent = totalApplicationsCount;
    totalInterviews.textContent = interviewCount;
    totalSelected.textContent = selectedCount;
    totalRejected.textContent = rejectedCount;
}

function renderJobs() {

    jobList.innerHTML = "";

    jobs.forEach((job, index) => {

        const row = `
            <tr>
                <td>${job.company}</td>
                <td>${job.role}</td>
                <td>${job.applicationDate}</td>
                <td>${job.status}</td>
                <td>
                    <button
                        class="delete-btn"
                        data-index="${index}">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        jobList.innerHTML += row;
    });

    updateCounters();
}

jobform.addEventListener("submit", function(event){

    event.preventDefault();

    const company = companyInput.value;
    const role = roleInput.value;
    const applicationDate = dateInput.value;
    const status = statusInput.value;

    if(
        company === "" ||
        role === "" ||
        applicationDate === ""
    ){
        alert("Please fill all fields");
        return;
    }

    const job = {
        company,
        role,
        applicationDate,
        status
    };

    jobs.push(job);

    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );

    renderJobs();

    jobform.reset();

});

jobList.addEventListener("click", function(event){

    if(event.target.classList.contains("delete-btn")){

        const index =
        event.target.dataset.index;

        jobs.splice(index, 1);

        localStorage.setItem(
            "jobs",
            JSON.stringify(jobs)
        );

        renderJobs();
    }

});

searchInput.addEventListener("keyup", function(){

    const searchValue =
    searchInput.value.toLowerCase();

    const rows =
    document.querySelectorAll("#job-list tr");

    rows.forEach(function(row){

        const company =
        row.children[0].textContent
        .toLowerCase();

        if(company.includes(searchValue)){

            row.style.display = "";

        }else{

            row.style.display = "none";

        }

    });

});

renderJobs();