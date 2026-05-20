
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



// EDIT TODO
function onEdit(ele) {

    let EDIT_ID = ele.closest('li').id
    localStorage.setItem('EDIT_ID', EDIT_ID)

    let editObj = todoArr.find(t => {
        return t.todoId === EDIT_ID
    })

    todoItemControl.value = editObj.todoItem

    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
}


// REMOVE TODO
function onRemove(ele) {

    Swal.fire({
        title: "Are you sure, you want to remove todo item?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!"

    }).then((result) => {

        if (result.isConfirmed) {

            // REMOVE_ID
            let REMOVE_ID = ele.closest('li').id
            cl(REMOVE_ID)

            // GET_INDEX
            let GET_INDEX = todoArr.findIndex(t => t.todoId === REMOVE_ID)
            cl(GET_INDEX)

            // REMOVE OBJECT FROM ARRAY
            let removeObj = todoArr.splice(GET_INDEX, 1)
            cl(todoArr)

            // UPDATE ARR IN DB(LS)
            localStorage.setItem('todoArr', JSON.stringify(todoArr))

            // REMOVE LI FROM UI
            ele.closest('li').remove()

            snackBar(
                `The Todo Item ${removeObj[0].todoItem} is removed successfully !!!`
            )
        }
    })
}

// ADD TODO
function onTodoAdd(eve) {

    eve.preventDefault()
    cl('submit working')
    if (todoItemControl.value.length > 0) {

        let NEW_TODO_ITEM = {
            todoItem: todoItemControl.value,
            todoId: uuid()
        }

        todoForm.reset()

        // PUSH NEW_TODO_ITEM IN TODO_ARR
        todoArr.push(NEW_TODO_ITEM)

        // UPDATE ARRAY IN LS
        localStorage.setItem('todoArr', JSON.stringify(todoArr))

        // CREATE NEW LI IN UI
        let li = document.createElement('li')

        li.className = 'list-group-item d-flex justify-content-between'

        li.id = NEW_TODO_ITEM.todoId

        li.innerHTML = `
                        <strong>${NEW_TODO_ITEM.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button" onclick="onEdit(this)"></i>

                            <i class="fa-solid fa-trash-can fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
                        </div>
                       `

        todoList.append(li)

        snackBar(`The new Todo Item ${NEW_TODO_ITEM.todoItem} added successfully`)
    }
}


function ontodoSubmit(eve){
       eve.preventDefault();

   let NEW_OBJ ={ 
       todoItem:todoItemControl.value , 
       todoId:Date.now().toString()
   }
  
    localArr.push(NEW_OBJ);


    localStorage.setItem('todoArr', JSON.stringify(localArr));


    let li = document.createElement('li') ;
       li.id= NEW_OBJ.todoId; 
       li.className= `list-group-item d-flex justify-content-between `; 
        li.innerHTML = `<strong>${NEW_OBJ.todoItem}</strong>
                            <div>
                                <i onclick="onEdit(this)"  class="fa-solid fa-pen-to-square text-primary"></i>
                                <i onclick="onRemove(this)"  class="fa-solid fa-trash text-danger"></i>
                            </div>`
        todoContainer.append(li)
        eve.target.reset()

}   


// UPDATE TODO
function onTodoUpdate() {

    // UPDATE_ID
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    // UPDATED_OBJ
    let UPDATED_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATE_ID
    }
    cl(UPDATED_OBJ)
    todoForm.reset()

    // UPDATE IN TODOSARR
    let getIndex = todoArr.findIndex(t => {
        return t.todoId === UPDATE_ID
    })

    todoArr[getIndex] = UPDATED_OBJ

    // UPDATE IN DB(LOCALSTORAGE)
    localStorage.setItem('todoArr', JSON.stringify(todoArr))

    // UPDATE IN UI
    let li = document.getElementById(UPDATE_ID).firstElementChild

    li.innerText = UPDATED_OBJ.todoItem

    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')

    snackBar(`The todo item ${UPDATED_OBJ.todoItem} is updated successfully !!!`)
}


todoForm.addEventListener('submit', onTodoAdd)

updateTodoBtn.addEventListener('click', onTodoUpdate)

















todoForm.addEventListener('submit',onTodoAdd)