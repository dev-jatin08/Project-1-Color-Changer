let colors = ["red","green","grey","blue"];
const buttons = document.getElementsByClassName("buttons");
for(let i =0 ;i<buttons.length;i++){
    buttons[i].style.backgroundColor = colors[i];
}
const body = document.querySelector('body');
Array.from(buttons).forEach( button =>{
    button.addEventListener('click', function(e){
        if(body.style.backgroundColor === e.target.style.backgroundColor){
            body.style.backgroundColor = "";
        }
        else
            body.style.backgroundColor = e.target.style.backgroundColor;
    })
});