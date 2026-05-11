const input = document.getElementById("input-box");
const note = document.getElementById("list-container");

// add note
function addnote() {

    if (input.value === "") {

        alert("You must write something");

    } else {

        let li = document.createElement("li");
        li.innerHTML = input.value;

        note.appendChild(li);

        // delete icon
        let deleticon = document.createElement("span");

        deleticon.innerHTML =
            "<ion-icon name='trash-outline'></ion-icon>";

        li.appendChild(deleticon);

        savadata();
    }

    input.value = "";
}

// delete process
note.addEventListener("click", function (e) {

    if (e.target.tagName === "LI") {

        e.target.classList.toggle("checked");

        savadata();

    } 
    
    else if (e.target.tagName === "SPAN") {

        e.target.parentElement.remove();

        savadata();
    }

}, false);

// save data
function savadata() {

    localStorage.setItem("data", note.innerHTML);
}

// show saved data
function showlist() {

    note.innerHTML = localStorage.getItem("data");
}

showlist();