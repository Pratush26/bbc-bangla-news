//  utiliy
let nav = document.getElementById("category")

// Category navigation bar functionality
async function categoryNav(url) {
    let data = await (await fetch(url)).json();
    data.categories.forEach(e => {
        let link = document.createElement("span");
        link.dataset.id = `${e.id}`
        link.className = " hover:border-b-4 border-red-800 transition-all duration-150 cursor-pointer"
        link.innerText = `${e.title}`;
        nav.appendChild(link);
    });
}
categoryNav("https://news-api-fs.vercel.app/api/categories")

//  Click funtionality
nav.addEventListener("click", async (e) => {
    let data = await (await fetch(`https://news-api-fs.vercel.app/api/categories/${e.target.dataset.id}`)).json();
    console.log(data.articles)

})