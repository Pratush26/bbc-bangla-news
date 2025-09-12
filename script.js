//  utiliy
let nav = document.getElementById("category");
let container = document.getElementById("container");

// Category navigation bar functionality
async function categoryNav(url) {
    try {
        let data = await (await fetch(url)).json();
        data.categories.forEach(e => {
            let link = document.createElement("span");
            link.dataset.id = `${e.id}`
            link.className = "hover:border-b-4 border-red-800 transition-all duration-150 cursor-pointer"
            link.innerText = `${e.title}`;
            nav.appendChild(link);
        });
    } catch (err) {
        console.error(err)
    }
    let link = document.createElement("span");
    link.dataset.id = "popular"
    link.className = "hover:border-b-4 border-red-800 transition-all duration-150 cursor-pointer"
    link.innerText = "সর্বাধিক পঠিত";
    nav.appendChild(link);

    //  by default show the main page news
    document.querySelector("main > h1").innerHTML = "";
    data = await (await fetch(`https://news-api-fs.vercel.app/api/categories/main`)).json();
    container.style.gridTemplateColumns = "repeat(4, 1fr)";
    data.articles.forEach((e, i) => {
        let item = document.createElement("span")
        item.className = "text-rose-950 text-lg flex flex-col item-center justify-between p-3 rounded-lg  hover:bg-gray-100";
        if (i === 0) {
            item.style.gridColumn = "span 2";
            item.style.gridRow = "span 2";
        }
        item.dataset.id = `${e.id}`;
        item.innerHTML = `<img src="${e.image.srcset[0].url}" alt="${e.image.alt}" class="aspect-video">
                <p class="cursor-pointer">${e.title}</p>
                <p class="text-gray-500 text-xs font-semibold">${e.time}</p>`;
        container.appendChild(item)
    })
}
categoryNav("https://news-api-fs.vercel.app/api/categories")

//  Click funtionality
nav.addEventListener("click", async (e) => {
    if (e.target.matches("span")) {
        nav.querySelectorAll("span").forEach(b => b.classList.remove("border-b-4"))
        e.target.classList.add("border-b-4")
        try {
            let data = [];
            container.innerHTML = "";
            container.style.gridTemplateColumns = "repeat(4, 1fr)";

            //  popular content
            if (e.target.dataset.id == "popular") {
                document.querySelector("main > h1").innerHTML = "পাঠকপ্রিয় খবর</h1>";
                data = await (await fetch(`https://news-api-fs.vercel.app/api/${e.target.dataset.id}`)).json();
                container.style.gridTemplateColumns = "repeat(1, 1fr)";
                let box = document.createElement("ul")
                box.className = "list-disc space-y-4";
                data.articles.forEach(e => {
                    let item = document.createElement("li")
                    item.className = "cursor-pointer text-rose-950 text-lg space-y-2";
                    item.dataset.id = `${e.id}`;
                    item.innerHTML = `<p>${e.title}</p>
                <p class="text-gray-500 text-xs font-semibold">${new Date(e.scrapedAt).toLocaleString("bn-BD", {
                        dateStyle: "full",
                        timeStyle: "short"
                    })}</p>`;
                    box.appendChild(item)
                })
                container.appendChild(box)
            }
            else if (e.target.dataset.id == "main") {
                document.querySelector("main > h1").innerHTML = "";
                data = await (await fetch(`https://news-api-fs.vercel.app/api/categories/${e.target.dataset.id}`)).json();
                data.articles.forEach((e, i) => {
                    let item = document.createElement("span")
                    item.className = "text-rose-950 text-lg flex flex-col item-center justify-between p-3 rounded-lg  hover:bg-gray-100";
                    if (i === 0) {
                        item.style.gridColumn = "span 2";
                        item.style.gridRow = "span 2";
                    }
                    item.dataset.id = `${e.id}`;
                    item.innerHTML = `<img src="${e.image.srcset[0].url}" alt="${e.image.alt}" class="aspect-video">
                    <p class="cursor-pointer">${e.title}</p>
                    <p class="text-gray-500 text-xs font-semibold">${e.time}</p>`;
                    container.appendChild(item)
                })
            }
            else {
                //  other category
                document.querySelector("main > h1").innerHTML = `${e.target.innerText}`;
                data = await (await fetch(`https://news-api-fs.vercel.app/api/categories/${e.target.dataset.id}`)).json();
                data.articles.forEach(e => {
                    let item = document.createElement("span")
                    item.className = "text-rose-950 text-lg flex flex-col item-center justify-between p-3 rounded-lg  hover:bg-gray-100";
                    item.dataset.id = `${e.id}`;
                    item.innerHTML = `<img src="${e.image.srcset[0].url}" alt="${e.image.alt}" class="aspect-video">
                <p class="cursor-pointer">${e.title}</p>
                <p class="text-gray-500 text-xs font-semibold">${e.time}</p>`;
                    container.appendChild(item)
                })
            }
        } catch (err) {
            console.error(err)
        }
    }
})

//  Detail news functionality
let newsDetails = async (e) => {
    try {
        container.innerHTML = "";
        container.style.gridTemplateColumns = "7fr 3fr";
        let data = await (await fetch(`https://news-api-fs.vercel.app/api/news/${e}`)).json();
            let section = document.createElement("section");
            section.className = "";

            let title = document.createElement("h1");
            title.className = "text-5xl font-bold";
            title.innerText = `${data.article.title}`;
            section.appendChild(title);

            let imgSerial = Math.ceil(data.article.content.length / data.article.images.length);
            let imgIncrement = Math.ceil(data.article.content.length / data.article.images.length);
            let imgCount = 0;

            data.article.content.forEach((e, i) => {
                if (i == imgSerial || i == 0) {
                    let img = document.createElement("img");
                    img.src = `${data.article.images[imgCount].url}`;
                    img.className = "mx-auto mb-4 mt-8";
                    img.alt = `${data.article.images[imgCount].caption}`;
                    section.appendChild(img);
                    imgCount++;
                    if (i == 0) imgSerial = 0;
                    imgSerial += imgIncrement;
                }
            let txt = document.createElement("p");
            txt.className = "text-rose-950 text-lg flex flex-col item-center justify-between p-3 rounded-lg  hover:bg-gray-100";
            txt.innerText = `${e}`
            section.appendChild(txt)
        })
        container.appendChild(section)
        console.log(data.article.content.length)
        console.log(data.article.images.length)
    } catch (err) {
        console.error(err)
    }
}

container.addEventListener("click", (e) => {
    const target = e.target.closest("span, li");
    if (!target) return;
    newsDetails(target.dataset.id);
});