
const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];




// Step 1: search and show each result with a ★ Add button

async function search() {
    const url = `https://openlibrary.org/search.json?q=${searchBox.value}&limit=10`;

    const response = await fetch(url);
    console.log(response);

    const data = await response.json();
    console.log(data);
    const items = data.docs;

    results.textContent = "";
    items.forEach(function (item) {
        results.appendChild(makeCard(item))
    })

}

searchButton.addEventListener("click", search);

function makeCard(item) {
    const name = item.title;

        const card = document.createElement("div");
        card.className = "bg-white rounded-x1 shadow p-4";

    if(myList.includes(name)) {
        card.classList.add("ring-2", "ring-purple-300");
    }

    if (item.cover_i) {
        const picture = document.createElement("img");
        picture.src = `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`;
        picture.alt = name;
        picture.className = "h-64 mx-auto rounded-lg mb-3";
        card.appendChild(picture);
  }


       
        const title = document.createElement("h2");
        title.className = "text-lg font-semibold";
        title.textContent = name;


        const addButton = document.createElement("button");
        addButton.className = "mt-3 text sm border rounded-full px-3 py-1 hover:bg-amber-100";
        addButton.textContent = "★ Add";
        addButton.addEventListener("click", function () {
            addToList(name);
        card.classList.add("ring-2", "ring-purple-300");  
        })

        card.appendChild(title);
        card.appendChild(addButton);
        return card;
}

// Step 2: add a name to myList, and save it

    function addToList(name) {
        myList.push(name);
        localStorage.setItem("myList", JSON.stringify(myList));
        showList();
    }



// Step 3: show my list

    function showList() {
    myListBox.textContent = "";
    myList.forEach(function (name) {
        const row = document.createElement("li");
        row.className = "list-group-item";
        row.textContent = `📖 ${name}`;
        myListBox.appendChild(row);
    });
}




// Step 4: load my list when the page opens (not inside a function)

    const saved = localStorage.getItem("myList");
    if(saved) {
    myList = JSON.parse(saved);
}

showList();

//Extra: the Clear list button
clearButton.addEventListener("click", function (){
myList = [];
localStorage.removeItem("myList");
showList();
});