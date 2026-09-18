let box=document.querySelector('#box');
let enter=document.querySelector('#enter');
let btn=document.querySelector('#btn');
btn.addEventListener('click', ()=>{
    let button= document.createElement('button');
    let check=document.createElement('input');
    check.type='checkbox';
    button.innerHTML="X"
    let div=document.createElement('div');
    div.style.display = 'flex';
    div.style.justifyContent = 'space-between';
    let di=document.createElement('div');
    di.append(check);
    di.append(document.createTextNode(enter.value));
    div.append(di);
    div.append(button);
    box.append(div);
    enter.value=" ";
    div.style.background='#0D1C42';
    button.addEventListener('click', ()=>{
        div.remove();
        button.remove();
    });
});