// ==========================================
// 1. CSS for Professional Look
// ==========================================
const style = document.createElement('style');
style.textContent = `
    #imprisonScriptUI {
        position: fixed;
        top: calc(100vh - 90px);
        left: calc(100vw - 180px);
        z-index: 99999;
        background: linear-gradient(145deg, #1e1e2f, #2a2a40);
        border: 1px solid #444;
        box-shadow: 0 8px 20px rgba(0,0,0,0.5);
        padding: 12px;
        border-radius: 10px;
        width: 160px;
        cursor: grab;
        user-select: none;
        touch-action: none;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        transition: box-shadow 0.2s;
    }
    #imprisonScriptUI:active {
        cursor: grabbing;
    }
    #imprisonRunBtn {
        width: 100%;
        padding: 10px 0;
        background: linear-gradient(135deg, #ff416c, #ff4b2b);
        color: white;
        border: none;
        border-radius: 6px;
        font-weight: bold;
        font-size: 14px;
        cursor: pointer;
        transition: transform 0.1s, box-shadow 0.2s;
        box-shadow: 0 4px 10px rgba(255, 75, 43, 0.4);
    }
    #imprisonRunBtn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 15px rgba(255, 75, 43, 0.6);
    }
    #imprisonRunBtn:active {
        transform: translateY(1px);
        box-shadow: 0 2px 5px rgba(255, 75, 43, 0.4);
    }
`;
document.head.appendChild(style);

// ==========================================
// 2. Create UI Container & Button
// ==========================================
const uiContainer = document.createElement('div');
uiContainer.id = "imprisonScriptUI";

const runButton = document.createElement('button');
runButton.id = "imprisonRunBtn";
runButton.textContent = '⚡ Run Imprison';

uiContainer.appendChild(runButton);
document.body.appendChild(uiContainer);

// ==========================================
// 3. FAST EXECUTION LOGIC (Smart Wait)
// ==========================================
// Yeh function element ko fast dhundhta hai bina lag kiye
function clickElement(selector, textToMatch = null, timeout = 3000) {
    return new Promise((resolve) => {
        const startTime = Date.now();
        
        const checkInterval = setInterval(() => {
            const elements = document.querySelectorAll(selector);
            let clicked = false;

            for (let el of elements) {
                if (!textToMatch || el.innerText.trim() === textToMatch) {
                    el.click();
                    clicked = true;
                    break;
                }
            }

            // Agar click ho gaya ya time limit cross ho gayi toh rok do
            if (clicked || Date.now() - startTime > timeout) {
                clearInterval(checkInterval);
                resolve(clicked); 
            }
        }, 30); // 30 millisecond speed (Super Fast)
    });
}

// ==========================================
// 4. Main Action Sequence
// ==========================================
async function runImprisonActions() {
    // Button styling change to show it's working
    runButton.textContent = '⏳ Running...';
    runButton.style.background = 'linear-gradient(135deg, #f1c40f, #e67e22)';
    runButton.style.pointerEvents = 'none'; // Prevent double clicking

    // Step 1: Click Action Button
    const actionBtn = document.querySelector('.planet-bar__button__action');
    if (actionBtn) actionBtn.click();

    // Step 2, 3 & 4: Click Imprison -> Exit -> Start User
    await clickElement('.mdc-list-item__text', 'Imprison', 2000);
    await clickElement('.mdc-list-item__text', 'Exit', 2000);
    await clickElement('.start__user', null, 2000);

    // Reset button back to normal
    runButton.textContent = '⚡ Run Imprison';
    runButton.style.background = ''; // Wapas pehle jaisa color
    runButton.style.pointerEvents = 'auto';
}

runButton.addEventListener('click', runImprisonActions);

// ==========================================
// 5. Smooth Dragging Logic (Move UI anywhere)
// ==========================================
let offsetX = 0, offsetY = 0, isDragging = false;

function startDrag(clientX, clientY) {
    const rect = uiContainer.getBoundingClientRect();
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;
    isDragging = true;
    uiContainer.style.transition = 'none'; // dragging ke time transition band
}

function performDrag(clientX, clientY) {
    if (!isDragging) return;
    let newLeft = clientX - offsetX;
    let newTop = clientY - offsetY;
    
    // Screen se bahar na jaye uski setting
    newLeft = Math.max(0, Math.min(window.innerWidth - uiContainer.offsetWidth, newLeft));
    newTop = Math.max(0, Math.min(window.innerHeight - uiContainer.offsetHeight, newTop));
    
    uiContainer.style.left = newLeft + 'px';
    uiContainer.style.top = newTop + 'px';
}

function stopDrag() {
    if (isDragging) {
        isDragging = false;
        uiContainer.style.transition = 'box-shadow 0.2s';
    }
}

// Mouse Events (PC)
uiContainer.addEventListener('mousedown', (e) => {
    if (e.target === runButton) return;
    e.preventDefault();
    startDrag(e.clientX, e.clientY);
});
document.addEventListener('mousemove', (e) => performDrag(e.clientX, e.clientY));
document.addEventListener('mouseup', stopDrag);

// Touch Events (Mobile)
uiContainer.addEventListener('touchstart', (e) => {
    if (e.target === runButton) return;
    const touch = e.touches[0];
    if (!touch) return;
    e.preventDefault();
    startDrag(touch.clientX, touch.clientY);
}, { passive: false });

document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    if (!touch) return;
    e.preventDefault();
    performDrag(touch.clientX, touch.clientY);
}, { passive: false });

document.addEventListener('touchend', stopDrag);
document.addEventListener('touchcancel', stopDrag);
