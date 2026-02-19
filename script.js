const images = [
    {src:"https://picsum.photos/id/1018/600/400", category:"nature"},
    {src:"https://picsum.photos/id/1015/600/400", category:"nature"},
    {src:"https://picsum.photos/id/1005/600/400", category:"people"},
    {src:"https://picsum.photos/id/1001/600/400", category:"tech"},
    {src:"https://picsum.photos/id/1003/600/400", category:"tech"},
    {src:"https://picsum.photos/id/1027/600/400", category:"people"}
];

const gallery = document.getElementById("gallery");

function displayImages(filter){
    gallery.innerHTML = "";

    const filtered = filter === "all" 
        ? images 
        : images.filter(img => img.category === filter);

    filtered.forEach(img => {
        const image = document.createElement("img");
        image.src = img.src;
        image.onclick = () => openModal(img.src);
        gallery.appendChild(image);
    });
}

function filterImages(category){
    document.querySelectorAll(".filter-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");
    displayImages(category);
}

function openModal(src){
    document.getElementById("modal").style.display = "block";
    document.getElementById("modalImg").src = src;
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
}

displayImages("all");
