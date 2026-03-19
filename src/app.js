const tbody = document.querySelector("#tbody")
employees = [
    { id: 1, name: "Péter", city: "Budapest", salary: 1000 },
    { id: 2, name: "Katalin", city: "Budapest", salary: 1500 },
    { id: 3, name: "József", city: "Szeged", salary: 2000 },
    { id: 4, name: "Dániel", city: "Pécs", salary: 900 },
    { id: 5, name: "Emma", city: "Debrecen", salary: 2700 },
]
var rows = ''
employees.forEach((emp) => {
    rows += makeRow(emp)
})
tbody.innerHTML = rows
function makeRow(emp){
    return `
    <tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.city}</td>
        <td>${emp.salary}</td>
        <td>
            <button type="reset" class="btn btn-danger">Törlés</button>
        </td>
        <td>
            <button type="button" class="btn btn-info">Szerkesztés</button>
        </td>
    </tr>
    `
}