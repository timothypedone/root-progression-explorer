// 1. Configuration & Data
const NOTES_F = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const NOTES_S = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const menu = [
    { label: "m2 ↑", steps: [1] }, 
    { label: "m2 ↓", steps: [-1] },
    { label: "M2 ↑", steps: [2] }, 
    { label: "M2 ↓", steps: [-2] },
    { label: "m3 ↑", steps: [3] }, 
    { label: "m3 ↓", steps: [-3] },
    { label: "M3 ↑", steps: [4] }, 
    { label: "M3 ↓", steps: [-4] },
    { label: "P4 ↑", steps: [5] }, 
    { label: "P4 ↓", steps: [-5] },
    { label: "Tritone + m2", steps: [6, -5] }
];

const btnContainer = document.getElementById("controls");
const display = document.getElementById("display-area");

// 2. Build UI Buttons
menu.forEach(item => {
    const btn = document.createElement("button");
    btn.textContent = item.label; // Securely applies the arrow symbols
    
    btn.addEventListener('click', () => {
        const allBtns = btnContainer.querySelectorAll('button');
        allBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(item.steps);
    });
    
    btnContainer.appendChild(btn);
});

// 3. Logic to Render Sequences
function render(steps) {
    display.textContent = ""; // Clear existing content securely
    let used = new Set();

    for (let i = 0; i < 12; i++) {
        if (!used.has(i)) {
            let indices = [];
            let curr = i;
            let sIdx = 0;

            while (!indices.includes(curr) && indices.length < 12) {
                indices.push(curr);
                used.add(curr);
                // The +12 handles negative steps like P4 desc [-5] correctly
                curr = (curr + steps[sIdx % steps.length] + 12) % 12;
                sIdx++;
            }

            const row = document.createElement("div");
            row.className = "group-row";

            indices.forEach((idx, order) => {
                const noteContainer = document.createElement("span");

                if (NOTES_S[idx] === NOTES_F[idx]) {
                    noteContainer.textContent = NOTES_S[idx];
                } else {
                    const sharpSpan = document.createElement("span");
                    sharpSpan.className = "sharp-name";
                    sharpSpan.textContent = NOTES_S[idx];

                    const slashSpan = document.createElement("span");
                    slashSpan.className = "slash";
                    slashSpan.textContent = "/";

                    const flatSpan = document.createElement("span");
                    flatSpan.className = "flat-name";
                    flatSpan.textContent = NOTES_F[idx];

                    noteContainer.appendChild(sharpSpan);
                    noteContainer.appendChild(slashSpan);
                    noteContainer.appendChild(flatSpan);
                }

                row.appendChild(noteContainer);

                if (order < indices.length - 1) {
                    row.appendChild(document.createTextNode(" - "));
                }
            });

            display.appendChild(row);
        }
    }
}