
/*============================================
  PRÉPARATION - Sélection des éléments DOM
============================================*/
let tasks = [];
const boutonAjouter = document.querySelector("#addBtn");
const input = document.querySelector("#taskInput");
const listeTache = document.querySelector("#taskList");
const boutonEffacer = document.querySelector("#clearBtn");

/*============================================
  FONCTIONS
============================================*/

/*foncion d'affichage*/
function render() {
  listeTache.textContent = "";

  tasks.forEach((task, index) => {
    let list = document.createElement("li");
    list.textContent = task;
    listeTache.appendChild(list);

    const btn = document.createElement("button");
    btn.textContent = "Supprimer";
    list.appendChild(btn);

    btn.addEventListener("click", () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      render();
    });
  });
}

/*fonction de sauvegarde*/
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

/*fonction pour ajouter une tâche*/
function addTask() {
  const newTask = input.value.trim();
  if (newTask) {
    tasks.push(newTask);
    save();
  }
}

/*============================================
  INITIALISATION - Charger les données
============================================*/

const tasksJSON = localStorage.getItem("tasks"); //récupère la valeur de task
if (tasksJSON) {
  //si tasks est true
  tasks = JSON.parse(tasksJSON); //récupère un objet
}
render();

/*============================================
  ÉVÉNEMENTS
============================================*/

/*ajouter une tache*/

boutonAjouter.addEventListener("click", addTask);

/*Tout effacer*/

boutonEffacer.addEventListener("click", () => {
  tasks = [];
  localStorage.removeItem('tasks');
  render();
});
