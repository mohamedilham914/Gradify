const gradientBox = document.querySelector(".gradient-box");
const selectMenu = document.querySelector(".select-box select");
const colorInputs = document.querySelectorAll(".colors input");
const textarea = document.querySelector("textarea");
const refreshBtn = document.querySelector(".refresh");
const copyBtn = document.querySelector(".copy");

// Fixed typo: .Value → .value (this was breaking your code!)
const generateGradient = (isRandom) => {
    if (isRandom) {
        colorInputs[0].value = getRandomColor();
        colorInputs[1].value = getRandomColor();
    }

    const gradient = `linear-gradient(${selectMenu.value}, ${colorInputs[0].value}, ${colorInputs[1].value})`;

    // Update preview box
    gradientBox.style.background = gradient;

    // UPDATE ENTIRE PAGE BACKGROUND (this is what you wanted!)
    document.body.style.background = gradient;

    // Update the textarea
    textarea.value = `background: ${gradient};`;
};

const getRandomColor = () => {
    const randomHex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
    return `#${randomHex}`;
};

const copyCode = () => {
    navigator.clipboard.writeText(textarea.value);
    copyBtn.innerText = "Code Copied!";
    setTimeout(() => copyBtn.innerText = "Copy Code", 1600);
};

// Real-time updates when colors or direction change
colorInputs.forEach(input => {
    input.addEventListener("input", () => generateGradient(false));
});

selectMenu.addEventListener("change", () => generateGradient(false));

// Buttons
refreshBtn.addEventListener("click", () => generateGradient(true));
copyBtn.addEventListener("click", copyCode);

// Initial load
generateGradient(false);