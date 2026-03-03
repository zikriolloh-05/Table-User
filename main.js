let box = document.querySelector(".box");
let api = "https://6852622e0594059b23cd4299.mockapi.io/data/users";
// ? add Modal
let btnAddUser = document.querySelector(".btnAddUser");
let addModal = document.querySelector(".addModal");
let addForm = document.querySelector(".addForm");
let btnAddCancel = document.querySelector(".btnAddCancel");
let btnAddSave = document.querySelector(".btnAddSave");
let statusSelectAdd = document.querySelector(".statusSelectAdd");
// ? edit Modal
let editModal = document.querySelector(".editModal");
let editForm = document.querySelector(".editForm");
let statusSelectEdit = document.querySelector(".statusSelectEdit");
let btnEditCancel = document.querySelector(".btnEditCancel");
let btnEditSave = document.querySelector(".btnEditSave");
let select = document.querySelector(".select");
let search = document.querySelector(".search");
let idx = null;
// ? info Modal
let infoModal = document.querySelector(".infoModal");
let infoImage = document.querySelector(".infoImage");
let infoAdres = document.querySelector(".infoAdres");
let infoAge = document.querySelector(".infoAge");
let infoContact = document.querySelector(".infoContact");
let infoCountry = document.querySelector(".infoCountry");
let infoName = document.querySelector(".infoName");
let infoStatus = document.querySelector(".infoStatus");
let btnx = document.querySelector(".btnx");

btnEditCancel.onclick = () => {
    editModal.close();
}
btnAddCancel.onclick = () => {
    addModal.close();
}

btnx.onclick = () => {
    infoModal.close();
}
let taskValue = null;

search.oninput = () => {
    getData();
}

select.onclick = () => {
    getData();
}

btnAddUser.onclick = () => {
    addModal.showModal();
    addForm.onsubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted"); // проверка

        let obj = {
            status: addForm["statusSelectAdd"].value === "true",
            image: addForm["image"].value,
            name: addForm["name"].value,
            adres: addForm["adres"].value,
            contact: addForm["contact"].value,
            age: addForm["age"].value,
            country: addForm["country"].value,
        }
        addData(obj);
        addModal.close();
        addForm.reset();
    }
}

editForm.onsubmit = (e) => {
    e.preventDefault();
    let obj = {
        status: editForm["statusSelectEdit"].value === "true",
        image: editForm["image"].value,
        name: editForm["name"].value,
        adres: editForm["adres"].value,
        contact: editForm["contact"].value,
        age: editForm["age"].value,
        country: editForm["country"].value,
    }
    editData(idx, obj);
    editModal.close();
    editForm.reset();
}

async function infoData(task) {
    await fetch(`${api}/${task.id}`);
    infoImage.src = task.image;
    infoImage.style.borderRadius = "50%";
    infoImage.style.height = "100px";
    infoImage.style.textAline = "center";
    infoImage.style.width = "100px";
    infoAdres.innerHTML = task.adres;
    infoName.innerHTML = task.name;
    infoAge.innerHTML = `<b>Age:</b>` + task.age;
    infoContact.innerHTML = `<b>contact:</b>` + task.contact;
    infoCountry.innerHTML = `<b>country:</b>` + task.country;

    infoModal.showModal();
}

async function addData(obj) {
    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
    })
    getData();
}

async function getData() {
    let data = await fetch(api);
    let orders = await data.json();
    let searchValue = search.value.trim().toLowerCase();
    let selectValue = select.value;

    orders = orders.filter((item) => {
        if (selectValue === "all") return true;
        if (selectValue === "true") return item.status;
        if (selectValue === "false") return !item.status;
        return true;
    })

    if (searchValue) {
        orders = orders.filter(e => e.name.toLowerCase().includes(searchValue));
    }
    showData(orders);
}

async function editData(id, obj) {
    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
    })
    getData();
}

async function deleteData(id) {
    await fetch(`${api}/${id}`, { method: "DELETE" });
    getData();
}

function showData(orders) {
    box.innerHTML = "";
    orders.forEach((task) => {
        let divStatus = document.createElement("div");
        divStatus.classList.add("divStatus");
        let tdStatus = document.createElement("td");
        let tdCountry = document.createElement("td");
        tdCountry.innerHTML = task.country;
        let tdAge = document.createElement("td");
        tdAge.innerHTML = task.age;
        let divName = document.createElement("div");
        divName.classList.add("divName");
        let tdContact = document.createElement("td");
        tdContact.innerHTML = task.contact;
        let tdAdres = document.createElement("p");
        tdAdres.innerHTML = task.adres;
        tdAdres.classList.add("tdAdres");
        let tdName = document.createElement("p");
        tdName.innerHTML = task.name;
        tdName.classList.add("tdName");
        let tdImage = document.createElement("img");
        tdImage.src = task.image;
        tdImage.classList.add("image");
        let tdId = document.createElement("td");
        tdId.innerHTML = task.id;
        let tr = document.createElement("tr");
        let Actions = document.createElement("td");
        Actions.classList.add("Actions")
        let btnEdit = document.createElement("button");
        btnEdit.innerHTML = "🖋️";
        let btnDelete = document.createElement("button");
        btnDelete.innerHTML = "🗑️";
        let btnInfo = document.createElement("button");
        btnInfo.innerHTML = "👁️";
        if (task.status) {
            divStatus.innerHTML = "Verified";
            divStatus.style.color = "green";
            divStatus.style.backgroundColor = "rgba(6, 244, 6, 0.161)";
            divStatus.style.borderRadius = "15px";
            divStatus.style.height = "30px";
            divStatus.style.fontSize = "18px";
            divStatus.style.width = "90px";
            divStatus.style.justifySelf = "center";
            divStatus.style.placeItems = "center";

        } else {
            divStatus.innerHTML = "Rejected";
            divStatus.style.color = "red";
            divStatus.style.backgroundColor = "rgba(255, 0, 0, 0.169)";
            divStatus.style.borderRadius = "15px";
            divStatus.style.height = "30px";
            divStatus.style.fontSize = "18px";
            divStatus.style.width = "90px";
            divStatus.style.justifySelf = "center";
            divStatus.style.placeItems = "center";
        }

        btnEdit.onclick = () => {
            idx = task.id;
            editModal.showModal();
            editForm["statusSelectEdit"].value = task.status;
            editForm["image"].value = task.image
            editForm["name"].value = task.name
            editForm["adres"].value = task.adres
            editForm["contact"].value = task.contact
            editForm["age"].value = task.age
            editForm["country"].value = task.country
        }

        btnDelete.onclick = () => {
            deleteData(task.id);
        }

        btnInfo.onclick = () => {
            infoData(task);
        }

        btnEdit.style.marginLeft = "10px";
        btnDelete.classList.add("btnDelete");
        btnEdit.classList.add("btnEdit");
        btnInfo.classList.add("btnInfo");
        btnDelete.style.marginLeft = "10px";
        btnDelete.style.cursor = "pointer";
        btnInfo.style.cursor = "pointer";
        btnEdit.style.cursor = "pointer";

        divStatus.append(tdStatus);
        Actions.append(btnInfo, btnEdit, btnDelete);
        divName.append(tdImage, tdName, tdAdres);
        tr.append(tdId, divName, tdContact, tdAge, tdCountry, divStatus, Actions);
        box.append(tr);
    })
}

getData();