

//1. Script for Dropdown menu
const dropdown = document.getElementById("menu");
const list = document.getElementById("menu-items");

dropdown.addEventListener("click", callback);

function callback(){
    if (list.style.display !== "block"){
        list.style.display = "block";
    }else{
        list.style.display = "none";
    };
}

document.body.addEventListener("click", (e)=>{
    if (list.style.display === "block" && !(list.contains(e.target)) && e.target !== dropdown){
        list.style.display = "none";
    };
});

//2. Script for to-do list

const add = document.getElementById("add");
const toDoList = document.getElementById("to-do-list");

add.addEventListener("click", ()=>{
    const input = document.getElementById("task");
    const value = input.value;

    if (!value){
        alert("Please Write Something");
        return;
    }

    //Creating list item, remove and done button
    const li = document.createElement("li");
    const done = document.createElement("button");
    const remove = document.createElement("button");
    li.textContent = value;
    li.classList.add("li");

    done.textContent = "Done";
    remove.textContent = "Remove";

    done.classList.add("btn-styling");
    remove.classList.add("btn-styling");
    done.style.marginLeft = "10px";
    remove.style.marginLeft = "10px";

    li.appendChild(done);
    li.appendChild(remove);

    toDoList.appendChild(li);
    input.value = "";
})

//Script to mark done or remove the task in to-do list

toDoList.addEventListener("click", (e)=>{
    const triggered = e.target;
    if (triggered.textContent === "Done"){
        const li = triggered.closest("li");
        li.classList.toggle("done");
    }

    if (triggered.textContent == "Remove"){
        const li = triggered.closest("li");
        li.remove();
    }
})


//3. Scripting for Notes Section
const nButton = document.getElementById("nButton");
const notesList = document.getElementById("notes-list");

nButton.addEventListener("click", ()=>{
    const nTitle = document.getElementById("nTitle");
    const nDescription = document.getElementById("nDescription");

    const title = nTitle.value;
    const description = nDescription.value;

    if (!title || !description){
        alert("Please write something before submitting");
        return;
    }

    //Creating another div element to write the title and description for each note
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const del = document.createElement("button");

    //Creating class list to design to the note
    div.classList.add("note");

    h3.textContent = title;
    p.textContent = description;
    del.textContent = "🗑️";

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(del);

    nTitle.value = "";
    nDescription.value = "";

    notesList.append(div);
})

notesList.addEventListener("click", (e)=>{
    if (e.target.tagName == "BUTTON"){
        e.target.closest("div").remove();
    }
})

//4. Changing theme to light mode to dark mode and vice versa.
const themeBtn = document.getElementById("toggle");

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
})


//5. Script for form validation section
const formBtn = document.getElementById("form-btn");

formBtn.addEventListener("click", formSubmit);

function formSubmit(e){
    const name = document.getElementById("form-name");
    const email = document.getElementById("form-email");
    const password = document.getElementById("form-password");

    const nameValue = name.value;
    const emailValue = email.value;
    const passwordValue = password.value;

    if (!nameValue){
        e.preventDefault();
        alert("Name must be filled.");
        return;
    }else if (!emailValue){
        e.preventDefault();
        alert("Email must be filled");
        return;
    }else if (!passwordValue){
        e.preventDefault();
        alert("Password must be filled");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(emailValue);

    if (!isValid){
        alert("Email is invalid");
        return;
    }

    e.preventDefault();
    name.value = "";
    email.value = "";
    password.value = "";
    alert("Form Succesfully Submitted");
}