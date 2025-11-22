let inner = document.querySelector('.inner');
let h1 = document.querySelector('h1');
let btn = document.querySelector('button');
let grow = 0;

btn.addEventListener('click',function(){
   let int  =  setInterval(function(){
    grow++;
    inner.style.width = grow+'%';
    h1.innerHTML = grow+'%';
    },100);

    setTimeout(function(){
    clearInterval(int);
    btn.style.opacity = .5+'0';
    },10000);

    

})