function allocate() {

    let blocks = document.getElementById("blocks").value.split(",").map(Number);
    let processes = document.getElementById("processes").value.split(",").map(Number);
    let algo = document.getElementById("algo").value;

    let allocation = new Array(processes.length).fill(-1);

    if (algo === "first") {
        for (let i = 0; i < processes.length; i++) {
            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    allocation[i] = j;
                    blocks[j] -= processes[i];
                    break;
                }
            }
        }
    }

    else if (algo === "best") {
        for (let i = 0; i < processes.length; i++) {
            let bestIndex = -1;

            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    if (bestIndex === -1 || blocks[j] < blocks[bestIndex]) {
                        bestIndex = j;
                    }
                }
            }

            if (bestIndex !== -1) {
                allocation[i] = bestIndex;
                blocks[bestIndex] -= processes[i];
            }
        }
    }

    else if (algo === "worst") {
        for (let i = 0; i < processes.length; i++) {
            let worstIndex = -1;

            for (let j = 0; j < blocks.length; j++) {
                if (blocks[j] >= processes[i]) {
                    if (worstIndex === -1 || blocks[j] > blocks[worstIndex]) {
                        worstIndex = j;
                    }
                }
            }

            if (worstIndex !== -1) {
                allocation[i] = worstIndex;
                blocks[worstIndex] -= processes[i];
            }
        }
    }

    displayResult(processes, allocation);
}

function displayResult(processes, allocation) {
    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    for (let i = 0; i < processes.length; i++) {
        let block = document.createElement("div");
        block.classList.add("block");

        if (allocation[i] !== -1) {
            block.classList.add("allocated");
            block.innerText = "P" + (i + 1);
        } else {
            block.classList.add("notallocated");
            block.innerText = "P" + (i + 1);
        }

        outputDiv.appendChild(block);
    }
}