// let box=document.querySelector('#box');
// let enter=document.querySelector('#enter');
// let btn=document.querySelector('#btn');
// btn.addEventListener('click', ()=>{
//     let button= document.createElement('button');
//     let check=document.createElement('input');
//     check.type='checkbox';
//     button.innerHTML="X"
//     let div=document.createElement('div');
//     div.style.display = 'flex';
//     div.style.justifyContent = 'space-between';
//     let di=document.createElement('div');
//     di.append(check);
//     di.append(document.createTextNode(enter.value));
//     div.append(di);
//     div.append(button);
//     box.append(div);
//     enter.value=" ";
//     div.style.background='#0D1C42';
//     button.addEventListener('click', ()=>{
//         div.remove();
//         button.remove();
//     });
// });



let box = document.querySelector('#box');
let enter = document.querySelector('#enter');
let btn = document.querySelector('#btn');
let todos = JSON.parse(localStorage.getItem('todos')) || [];
function createTodo(todo) {
    let button = document.createElement('button');
    let check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = todo.completed;
    button.innerHTML = "X";
    let div = document.createElement('div');
    div.style.display = 'flex';
    div.style.justifyContent = 'space-between';
    let di = document.createElement('div');
    di.append(check);
    di.append(document.createTextNode(todo.text));
    div.append(di);
    div.append(button);
    box.append(div);
    div.style.background = '#0D1C42';
    // Checkbox
    check.addEventListener('change', () => {

        todo.completed = check.checked;

        localStorage.setItem('todos', JSON.stringify(todos));

    });

    // Delete button
    button.addEventListener('click', () => {

        div.remove();

        todos = todos.filter(item => item !== todo);

        localStorage.setItem('todos', JSON.stringify(todos));

    });
}


// Add new todo
btn.addEventListener('click', () => {

    if (enter.value.trim() === "") {
        return;
    }

    let todo = {
        text: enter.value,
        completed: false
    };

    todos.push(todo);

    localStorage.setItem('todos', JSON.stringify(todos));

    createTodo(todo);

    enter.value = "";

});


// Load todos when page opens
todos.forEach(todo => {
    createTodo(todo);
});