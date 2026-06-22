/*function showMessage()
{
    alert("Welcome to YBIT - Excellence In Technical Education");
}

console.log("About Page Loaded Successfully");
const select = document.getElementById('departmentSelect');
const departments = document.querySelectorAll('.department-info');

if(select):{
select.addEventListener('change', function() {
  departments.forEach(dep =>{
     dep.classList.add('hidden'));
  const selected = document.getElementById(this.value);
  if (selected) {
    selected.classList.remove('hidden');
  }
});
}*/
function showMessage() {
    alert("Welcome to YBIT - Excellence In Technical Education");
}

console.log("About Page Loaded Successfully");

const select = document.getElementById("departmentSelect");
const departments = document.querySelectorAll(".department-info");

if (select) {
    select.addEventListener("change", function () {
        departments.forEach(dep => {
            dep.classList.add("hidden");
        });

        const selected = document.getElementById(this.value);

        if (selected) {
            selected.classList.remove("hidden");
        }
    });
}