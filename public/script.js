
// ======================================
// 1. GET HTML ELEMENTS
// ======================================

const inputText = document.getElementById("inputText");
const charCount = document.getElementById("charCount");

const clearBtn = document.getElementById("clearBtn");
const correctBtn = document.getElementById("correctBtn");

const buttonText = document.getElementById("buttonText");
const loader = document.getElementById("loader");

const resultArea = document.getElementById("resultArea");
const correctedText = document.getElementById("correctedText");

const copyBtn = document.getElementById("copyBtn");
const errorMessage = document.getElementById("errorMessage");


// ======================================
// 2. INITIAL PAGE STATE
// ======================================

resultArea.style.display = "none";
errorMessage.textContent = "";


// ======================================
// 3. CHARACTER COUNTER
// ======================================

inputText.addEventListener("input", function () {

    const currentLength = inputText.value.length;

    charCount.textContent = `${currentLength} / 3000`;

});


// ======================================
// 4. CLEAR BUTTON
// ======================================

clearBtn.addEventListener("click", function () {

    inputText.value = "";

    charCount.textContent = "0 / 3000";

    resultArea.style.display = "none";

    errorMessage.textContent = "";

    correctedText.textContent = "";

    inputText.focus();

});


// ======================================
// 5. CORRECT SENTENCE BUTTON
// ======================================

correctBtn.addEventListener("click", async function () {

    const sentence = inputText.value.trim();

    // Validate empty input

    if (sentence === "") {

        errorMessage.textContent =
            "Please enter a sentence before correcting.";

        resultArea.style.display = "none";

        inputText.focus();

        return;
    }

    // Clear previous error

    errorMessage.textContent = "";

    // Show loading animation

    correctBtn.disabled = true;

    buttonText.textContent = "Processing...";

    loader.classList.remove("hidden");

    resultArea.style.display = "none";

    try {

        
const response = await fetch("/api/correct", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        sentence: sentence
    })
});

const data = await response.json();

if (!response.ok) {
    throw new Error(data.message || "Unable to process your sentence.");
}

if (!data.success || !data.correctedSentence) {
    throw new Error("Invalid response from server.");
}

correctedText.textContent = data.correctedSentence;
resultArea.style.display = "block";


    }

    catch (error) {

        errorMessage.textContent =
            "Something went wrong. Please try again.";

        console.error("Error:", error);

    }

    finally {

        // Stop loading animation

        correctBtn.disabled = false;

        buttonText.textContent = "✦ Correct My Sentence";

        loader.classList.add("hidden");

    }

});


// ======================================
// 6. COPY CORRECTED SENTENCE
// ======================================

copyBtn.addEventListener("click", async function () {

    const text = correctedText.textContent;

    if (!text.trim()) {

        errorMessage.textContent = "No result available to copy.";

        return;

    }

    try {

        await navigator.clipboard.writeText(text);

        copyBtn.textContent = "Copied! ✓";

        setTimeout(function () {

            copyBtn.textContent = "Copy Result";

        }, 2000);

    }

    catch (error) {

        errorMessage.textContent =
            "Unable to copy. Please check browser permissions.";

        console.error("Copy error:", error);

    }

});


// ======================================
// 7. APPLICATION READY
// ======================================

console.log("SentenceAI frontend is ready!");
