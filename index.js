let count = 0;

let countEl = document.getElementById("count");
let savedCountsEl = document.getElementById("saved-counts");

function increment() {
    count++;
    countEl.innerText = count;
}

function decrement() {
    if (count > 0) {
        count--;
        countEl.innerText = count;
    }
}

function resetCount() {
    count = 0;
    countEl.innerText = count;
}

function save() {
    savedCountsEl.innerText += count + " - ";
}