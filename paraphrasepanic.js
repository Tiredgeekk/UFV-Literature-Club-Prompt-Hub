// =====================================
// PARAPHRASE PANIC
// JAVASCRIPT
// =====================================


let totalWriters = 0;

let currentWriter = 1;

let versions = [];



// =====================================
// START GAME
// =====================================

function startGame() {

    totalWriters = parseInt(
        document.getElementById("writer-count").value
    );


    if (!totalWriters || totalWriters < 2 || totalWriters > 50) {

        alert("Please enter between 2 and 50 writers!");

        return;

    }


    currentWriter = 1;

    versions = [];


    document.getElementById("original-input").value = "";


    changeScreen("first-writer-screen");

}



// =====================================
// SUBMIT ORIGINAL PARAGRAPH
// =====================================

function submitOriginal() {

    let original = document
        .getElementById("original-input")
        .value.trim();


    if (original === "") {

        alert("Please write an original paragraph first!");

        return;

    }


    // Save the original paragraph.

    versions.push(original);


    // Move to the next writer.

    currentWriter = 2;


    changeScreen("pass-screen");

}



// =====================================
// READY FOR NEXT WRITER
// =====================================

function readyWriter() {

    showWritingScreen();

    changeScreen("writing-screen");

}



// =====================================
// SHOW WRITING SCREEN
// =====================================

function showWritingScreen() {


    document.getElementById("writer-number").textContent =
        "✍️ Writer " + currentWriter + " of " + totalWriters;


    // Only show the immediately previous version.

    let previousParagraph =
        versions[versions.length - 1];


    document.getElementById("previous-version").textContent =
        previousParagraph;


    // Clear the writing area.

    document.getElementById("paraphrase-input").value = "";


    // Change the button for the final writer.

    let submitButton =
        document.getElementById("submit-button");


    if (currentWriter === totalWriters) {

        submitButton.textContent = "✨ Finished!";

    }

    else {

        submitButton.textContent = "Next Writer →";

    }

}



// =====================================
// SUBMIT PARAPHRASE
// =====================================

function submitParaphrase() {


    let paraphrase = document
        .getElementById("paraphrase-input")
        .value.trim();


    if (paraphrase === "") {

        alert("Please write your paraphrase before continuing!");

        return;

    }


    // Save this writer's version.

    versions.push(paraphrase);



    // Check whether everyone has finished.

    if (currentWriter >= totalWriters) {

        revealTimeline();

    }

    else {

        currentWriter++;

        changeScreen("pass-screen");

    }

}



// =====================================
// REVEAL TIMELINE
// =====================================

function revealTimeline() {


    let timeline =
        document.getElementById("timeline");


    // Clear previous timeline.

    timeline.innerHTML = "";



    // Display every version in order.

    versions.forEach((version, index) => {


        let entry =
            document.createElement("div");


        entry.className = "story-info";


        let heading =
            document.createElement("h3");


        let paragraph =
            document.createElement("p");



        if (index === 0) {

            heading.textContent = "📝 Original Paragraph — Writer 1";

        }

        else {

            heading.textContent =
                "✍️ Writer " + (index + 1);

        }



        paragraph.className = "story-paragraph";

        paragraph.textContent = version;



        entry.appendChild(heading);

        entry.appendChild(paragraph);


        timeline.appendChild(entry);


    });



    changeScreen("reveal-screen");

}



// =====================================
// CHANGE SCREENS
// =====================================

function changeScreen(screenID) {


    document.getElementById("setup-screen")
        .classList.add("hidden");


    document.getElementById("first-writer-screen")
        .classList.add("hidden");


    document.getElementById("pass-screen")
        .classList.add("hidden");


    document.getElementById("writing-screen")
        .classList.add("hidden");


    document.getElementById("reveal-screen")
        .classList.add("hidden");



    document.getElementById(screenID)
        .classList.remove("hidden");

}



// =====================================
// RESET GAME
// =====================================

function resetGame() {


    totalWriters = 0;

    currentWriter = 1;

    versions = [];


    document.getElementById("writer-count").value = 6;

    document.getElementById("original-input").value = "";

    document.getElementById("paraphrase-input").value = "";

    document.getElementById("timeline").innerHTML = "";


    changeScreen("setup-screen");

}
