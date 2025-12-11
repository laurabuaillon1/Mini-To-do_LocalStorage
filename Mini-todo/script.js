
/*préparation*/
const task = [];

const boutonAjouter = document.querySelector("#addBtn");
const input = document.querySelector("#taskInput");
const listeTache = document.querySelector("#taskList");
const boutonEffacer = document.querySelector("#clearBtn");




/*ajouter une tâche*/
boutonAjouter.addEventListener("click", () => {
  console.log("bouton cliqué");


  if (input.value !== "") {
          task.push = input.value;




    function render() {

      task.forEach((element) => {
        let list = document.createElement("li");
        list.textContent = "";
      });
    }

    
  }

  render();
});
