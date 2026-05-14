
const cl = console.log




let todoArr =[] 





if(localStorage.getItem('todoArr')){
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
}
cl(todoArr)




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