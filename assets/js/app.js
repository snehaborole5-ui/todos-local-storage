
const cl = console.log




let todoArr =[] 

if(localStorage.getItem('todoArr')){
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
}
cl(todoArr)

const todoList = document.getElementById('todoList')
const todoForm = document.getElementById('todoForm')
const todoItemControl = document.getElementById('todoItem')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')



const uuid = () => {

  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(

    /[xy]/g,

    character => {

      const random = (Math.random() * 16) | 0

      const value = character === 'x' ? random : (random & 0x3) | 0x8

      return value.toString(16)

    }

  )

}

function snackBar(mgs){
    Swal.fire({
        title:mgs,
        icon:'success',
        timer:3000
    })
}
// TEMPLATING
function tempalating(arr) {

    let result = ''

    arr.forEach(obj => {

        result += `
                    <li class="list-group-item d-flex justify-content-between" id='${obj.todoId}'>

                        <strong>${obj.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button" onclick="onEdit(this)"></i>

                            <i class="fa-solid fa-trash fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
                        </div>

                    </li>
                  `
    })

    todoList.innerHTML = result
}

tempalating(todoArr)



