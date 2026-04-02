var btn = document.querySelector("button");

var main = document.querySelector("main");

var arr = ["Be yourself; everyone else is already taken.","So many books, so little time.","A room without books is like a body without a soul.","You only live once, but if you do it right, once is enough.","We accept the love we think we deserve.","All that we are is the result of what we have thought.","It is better to be hated for what you are than to be loved for what you are not.","I have not failed. I've just found 10,000 ways that won't work.","In three words I can sum up everything I've learned about life: it goes on.","If you tell the truth, you don't have to remember anything."];

btn.addEventListener("click", function() {

    var div = document.createElement("div");
    var h3 = document.createElement("h3");

    var a = Math.floor(Math.random()*arr.length);
    var x = Math.random()*100;
    var y = Math.random()*100;
    var rotation = Math.random()*361;
    var scl = Math.floor(Math.random()*3);

    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    
    div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
    div.style.right = x + "%";
    div.style.bottom= y + "%";
    div.style.rotate = rotation + "deg";
    div.style.width = "80px";
    div.style.height = "80px";
    div.style.position = "absolute";
    main.appendChild(div);




    
    h3.innerHTML = arr[a];

    h3.style.left = x+ "%";
    h3.style.top = y + "%";
    h3.style.rotate = rotation + "deg";
    h3.style.position = "absolute";
    h3.style.Color = "#e5eaf5";
    h3.style.scale = scl;

    main.appendChild(h3);

   
});
