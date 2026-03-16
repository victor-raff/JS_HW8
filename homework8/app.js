// send message Hello World! in console
console.log("Hello World!");

// variable to store owner name
let ownerName = "Victor";

// bool to tell if resume was downloaded
let resumeDownloadCount = 0;



// project arrays
let projectTitles = [
    "Memory Game",
    "Factorial Calculator",
    "Creating a Game"
];

let projectDescriptions = [
    "Created a memory game in C that allows users to test their memory skills by matching pairs of cards.",
    "Created a factorial calculator in C that computes the factorial of a given number using recursion and iteration.",
    "Currently working on a basic game."
];

let projectDeadlines = [
    "2024-10-01",
    "2024-11-15",
    "2026-04-15"
];

// experiece and education data arrrays
let experienceData = [
    ["Volunteer", "Feed My Starving Children", "2012", "Present"]
];

let educationData = [
    ["Northern Arizona University", "Computer Science", "2024", "2028"]
];


// call once page loads
document.addEventListener("DOMContentLoaded", function ()
{
    // grab greeting
    const greetingElement = document.getElementById("greeting");
    // call function
    const message = showGreeting(ownerName);
    // send message
    greetingElement.textContent = message;


    // store project deadline
    const projectDeadline = "2026-04-15";
    // call function to get days left
    const daysLeft = daysUntilDeadline(projectDeadline);
    // create message saying days until deadline
    console.log("Days until project deadline:", daysLeft);
    // grab remaining days element
    const daysElement = document.getElementById("days-remaining");
    // create text
    daysElement.textContent = daysLeft + " days";



    // create const for resume button and grab button with getElementById
    const resumeButton = document.getElementById("resumeBtn");
    const downloadDisplay = document.getElementById("downloadCount");

    // send alert to user when button is clicked using event listener click
    resumeButton.addEventListener("click", function () 
    {
        // increment download count
        incrementDownloadCount();
    });





    // add skill input and button
    const skillInput = document.getElementById("skillInput");
    const addSkillBtn = document.getElementById("addSkillBtn");
    const skillsContainer = document.getElementById("skillsContainer");

    // button click listener
    addSkillBtn.addEventListener("click", function ()
    {
        addSkill();
    })



    // project generator using loops
    const projectsContainer = document.getElementById("projectsContainer");

    const currentDate = new Date();

    //loop
    for (let i = 0; i < projectTitles.length; i++)
    {
        //create new cards
        const col = document.createElement("div");
        col.className = "col";

        const card = document.createElement("div");
        card.className = "card h-100";

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";

        const title = document.createElement("h5");
        title.className = "card-title";
        title.textContent = projectTitles[i];

        const description = document.createElement("p");
        description.className = "card-text";
        description.textContent = projectDescriptions[i];

        const deadline = document.createElement("p");
        deadline.className = "card-text";
        deadline.textContent = "Deadline: " + projectDeadlines[i];

        //convert deadline string to date
        const projectDate = new Date(projectDeadlines[i]);

        const status = document.createElement("p");
        status.className = "card-text";

        if (projectDate > currentDate)
        {
            status.textContent = "Status: Ongoing";
        }
        else if (projectDate < currentDate)
        {
            status.textContent = "Status: Completed";
        }
        else if (projectDate === currentDate)
        {
            status.textContent = "Status: Due Today";
        }

        // add elements to card
        cardBody.appendChild(title);
        cardBody.appendChild(description);
        cardBody.appendChild(deadline);
        cardBody.appendChild(status);
        card.appendChild(cardBody);
        col.appendChild(card);
        projectsContainer.appendChild(col);
    }


    // create tables for experience and education
    createTable(
        "Experience",
        ["Role", "Organization", "Start Year", "End Year"],
        experienceData
    );

    createTable(
        "Education",
        ["School", "Major", "Start Year", "End Year"],
        educationData
    );






});

// function to add skill to skills container
function addSkill()
{
    // grab skill input and container
    const skillInput = document.getElementById("skillInput");
    const skillsContainer = document.getElementById("skillsContainer");

    // get name from input
    let skillName = skillInput.value;

    // check if the input is empty
    if(skillName === "")
    {
        alert("Please enter a skill");
        return;
    }

    // create a new card for skills
    const col = document.createElement("div");
    col.className = "col";

    // create new card element
    const card = document.createElement("div");
    card.className = "card text-center h-100";

    // create new card body
    const cardBody = document.createElement("div");
    cardBody.className = "card-body";
    cardBody.textContent = skillName;

    // add the card body to the skills container
    card.appendChild(cardBody);
    col.appendChild(card);
    skillsContainer.appendChild(col);

    // clear the input after
    skillInput.value = "";
}

// created function to return greeting message
function showGreeting(name)
{
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// function to calculate deadline
function daysUntilDeadline(deadline)
{
    // variable to store current date
    let currentDate = new Date();
    // variable to store deadline
    let end = new Date(deadline);
    // calculate time difference
    let timeDifference = end - currentDate;
    // calculate days difference
    let daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    // return difference
    return daysDifference;
}



//function to increment download count
function incrementDownloadCount()
{
    resumeDownloadCount++;

    const downloadDisplay = document.getElementById("downloadCount");

    // update display
    downloadDisplay.textContent = "Resume Downloads: " + resumeDownloadCount;
}




// function for tables
function createTable(titles, headers, data)
{
    // grab container
    const container = document.getElementById("tablesContainer");

    // create table title
    const tableTitle = document.createElement("h4");
    tableTitle.textContent = titles;
    tableTitle.className = "mt-4";

    // create table element
    const table = document.createElement("table");
    table.className = "table table-striped table-bordered";

    // create table header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    // loop through headers and create th elements
    for(let i = 0; i < headers.length; i++)
    {
        const th = document.createElement("th");
        th.textContent = headers[i];
        headerRow.appendChild(th);
    }

    // add header row to thead and thead to table
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // create table body
    const tbody = document.createElement("tbody");
    
    // loop through data and create rows and cells
    for(let i = 0; i < data.length; i++)
    {
        const row = document.createElement("tr");
        // loop through each item in the row and create td elements
        for(let j = 0; j < data[i].length; j++)
        {
            const cell = document.createElement("td");
            cell.textContent = data[i][j];
            row.appendChild(cell);
        }
        // add row to tbody
        tbody.appendChild(row);
    }
    
    // add tbody to table and table to container
    table.appendChild(tbody);
    container.appendChild(tableTitle);
    container.appendChild(table);
}