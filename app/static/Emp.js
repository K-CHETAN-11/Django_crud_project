let pBtn = document.getElementById("btn")
let employeesListDiv = document.getElementById("employeesListDiv")


function fetchallemp() {
    employeesListDiv.innerHTML=""
    fetch('http://127.0.0.1:8000/getEmployee/').then(res => res.json())
        .then(res => {
            let data = res.data
            for (let i = 0; i < data.length; i++) {
                let empDiv = document.createElement('div')
                empDiv.style.backgroundColor = "lightgreen"
                empDiv.style.margin = "10px"
                empDiv.style.padding = "1px"
                empDiv.style.textAlign = "center"
                empDiv.innerHTML = `
                <p>${data[i].name}</p>
                `
                employeesListDiv.append(empDiv)
            }
        })
        .catch(err => console.log(err));
}
document.addEventListener("DOMContentLoaded", () => {
    fetchallemp()

})

pBtn.addEventListener("click", () => {
    let n = document.getElementById("name").value
    let a = document.getElementById("age").value
    let e = document.getElementById("email").value
    let d = document.getElementById("dept").value
    console.log(n, a, e, d)

    let empData = {
        name: n,
        age: a,
        email: e,
        dept: d
    }


    fetch("http://127.0.0.1:8000/addEmployee/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(empData),

    })
    .then(res => res.json())
    .then(res => {
        document.getElementById("name").value=""
        document.getElementById("age").value=""
        document.getElementById("email").value=""
        document.getElementById("dept").value=""
        console.log(res)
        fetchallemp()
    })
    .catch((err) => console.log(err))
})