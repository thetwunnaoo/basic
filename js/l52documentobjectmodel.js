let val;

val = document;
val = document.doctype;
val = document.head;
val = document.body;

val = document.URL; // file:///home/mr-owl/Documents/Lessons/wdfbatch10/l52documentobjectmodel.html

val = document.links; // HTMLCollection 
val = document.links[0]; // <li class="list-group-item"> List Item 1 <a href="#" id="delete-item1" class="delete-item">delete</a></li>
val = document.links[3]; // <li class="list-group-item"> List Item 3 <a href="#" id="delete-item3" class="delete-item">delete</a></li>
val = document.links[3].id; // delete-item4
val = document.links[5].id; // clearall 

val = document.links[3].className; // delete-item myitem
val = document.links[3].classList; // DOMTokenList 
val = document.links[3].classList[0]; // delete-item 
val = document.links[3].classList[1]; // myitem

val = document.forms; // HTMLCollection 
val = document.forms[0];
val = document.forms[0].id; // form
val = document.forms[0].className; // form 
val = document.forms[0].classList;
val = document.forms[0].classList[0]; // form
val = document.forms[0].action; // file:///home/mr-owl/Documents/Lessons/wdfbatch10/l52documentobjectmodel.html
val = document.forms[0].method; // get 

val = document.images; // HTMLCollection 
val = document.images[0]; // <img src="https://cdn.pixabay.com/animation/2022/07/29/03/42/03-42-11-849_512.gif" id="loading" class="loading" alt="loader" />
val = document.images[0].id;
val = document.images[0].className;
val = document.images[0].classList;
val = document.images[0].classList[0];
val = document.images[0].alt;
val = document.images[0].src;

val = document.scripts; // HTMLCollection 
val = document.scripts[0];
val = document.scripts[0].src;
val = document.scripts[0].type;

console.log(val);


// => Change Styling 
document.getElementById('tasktitle').style.backgroundColor = 'green';
document.getElementById('tasktitle').style.color = '#fff';
document.getElementById('tasktitle').style.padding = '5px';

// => Change Content 
// document.getElementById('tasktitle').textContent = 'My Job';
// document.getElementById('tasktitle').innerText = 'My Tasks';
// document.getElementById('tasktitle').innerHTML = '<span style="color:yellow;">My Todo</span>';


// => Call by Class Name (Class)
// const lis = document.getElementsByClassName('list-group-item');
// console.log(lis); // HTMLCollection 
// console.log(lis[2]); 

// lis[2].style.color = 'blue';
// lis[2].textContent = 'Have to visit';
// lis[2].innerText = 'Have to cook';
// lis[2].innerHTML = 'Have to read <a href="#" id="delete-item1" class="delete-item">delete</a>'


// => Call by Tag Name (Element)
// const litags = document.getElementsByTagName('li');
// console.log(litags); // HTMLCollection 
// console.log(litags[1]); 

// litags[1].style.color = 'red';
// litags[1].innerHTML = `Have to cook <a href="#" id="delete-item1" class="delete-item">delete</a>`;


// // => Query Selector 
// console.log(document.querySelector('#tasktitle'));
// console.log(document.querySelector('.card-title'));
// console.log(document.querySelector('h3'));

// console.log(document.querySelector('li')); // only first li
// console.log(document.querySelector('.list-group-item'));

// document.querySelector('li').style.color = 'blue';
// document.querySelector('ul li').style.color = 'violet';
// document.querySelector('ul li:nth-child(odd)').style.color = 'gray';
// document.querySelector('ul li:nth-child(even)').style.color = 'silver';
// document.querySelector('ul li:last-child').style.color = 'green';
// document.querySelector('ul li:last-of-type').style.color = 'orange';
// document.querySelector('ul li:nth-of-type(4)').style.color = 'steelblue';


// => Query Selector All 
// console.log(document.querySelectorAll('#tasktitle')); // NodeList
// console.log(document.querySelectorAll('#tasktitle')[0]);

// console.log(document.querySelectorAll('.card-title')); // NodeList
// console.log(document.querySelectorAll('.card-title')[0]); 

// console.log(document.querySelectorAll('li')); // NodeList 
// console.log(document.querySelectorAll('li')[2]); 

// console.log(document.querySelectorAll('.list-group-item')); // NodeList
// console.log(document.querySelectorAll('ul .list-group-item')[3]);


const listitems = document.querySelector("ul").getElementsByClassName('list-group-item');
// console.log(listitems); // HTMLCollection 
// console.log(typeof listitems); // object 
// console.log(listitems[1]);

const arritems = Array.from(listitems);
// console.log(arritems);

// arritems.forEach(function(arritem){
//     console.log(arritem);
// });


const listitms = document.querySelectorAll('ul.list-group .list-group-item');
// console.log(listitms); // HTMLCollection 
// console.log(typeof listitms); // object 
// console.log(listitms[1]);

// listitms.forEach(function(listitm,idx){
    // console.log(listitm);

    // listitm.innerText =`Hello World`;
//     listitm.innerText = `${++idx} Hello Worlds`
// });


const lisodds = document.querySelectorAll('li:nth-child(odd)');
// console.log(lisodds);

const lisevens = document.querySelectorAll('li:nth-child(even)');
// console.log(lisevens);

// lisodds.forEach(function(lisodd){
//     lisodd.style.backgroundColor = 'gray';
// });

// lisevens.forEach(function(liseven){
//     liseven.style.backgroundColor = 'orange';
// });

// for(let i=0;i < lisevens.length;i++){
//     // console.log(i); // 0 1 
//     lisevens[i].style.backgroundColor = 'silver';
// }


// => Parent to Children 
let getli = document.querySelector('ul li');
    getli = document.querySelector('li.list-group-item');
    getli = document.querySelector('li.list-group-item:first-child');
console.log(getli);

let chl;
let getul = document.querySelector('ul.list-group');
// console.log(getul);

chl = getul.children; // HTMLCollection 
// console.log(chl);
// console.log(chl[2]);

// chl[1].textContent = 'Have to go';
// getul.children[1].innerText = 'Have to cook';
// getul.children[1].innerHTML = `Have to read <a href="#" id="delete-item1" class="delete-item">delete</a> `;


// => Parent to Children to Children 
chl = getul; // ul element 
chl = getul.children; // HTMLCollection 
chl = getul.children[0]; // li element 
chl = getul.children[0].children; // HTMLCollection 

    // ul      li          a 
chl = getul.children[0].children[0]; // a element 
chl = getul.children[0].children[0].id; // delete-item1
chl = getul.children[0].children[0].className; // delete-item
chl = getul.children[0].children[0].classList; // DOMTokenList 
chl = getul.children[0].children[0].classList[0]; // delete-item
chl = getul.children[0].children[0].href; // file:///home/mr-owl/Documents/Lessons/wdfbatch10/l52documentobjectmodel.html#

    // ul      li          a            
chl = getul.children[0].children[0].children; // HTMLCollection 
 // ul      li          a            i
chl = getul.children[0].children[0].children[0]; // i element  

console.log(chl);


// => Child Element Count
chl = getul.children.length; // 5
chl = getul.childElementCount; // 5 

chl = getul.children[0].children.length; // 1 
chl = getul.children[0].childElementCount; // 1 

chl = getul.children[0].children[0].childElementCount; // 1 
console.warn(chl);


// => Children to Parent Element 
const getfirstli = document.querySelector('li.list-group-item:first-child');
console.log(getfirstli);
                // li          ul 
let getparent = getfirstli.parentElement;
                // li          ul          div.card-footer 
    getparent = getfirstli.parentElement.parentElement;
                // li          ul        div.card-footer  div.card
    getparent = getfirstli.parentElement.parentElement.parentElement;
                // li          ul        div.card-footer  div.card    div.container 
    getparent = getfirstli.parentElement.parentElement.parentElement.parentElement;
console.log(getparent);


// => Next Element Sibling 
let getsibling = getfirstli;
                // li 1      li 2
    getsibling = getfirstli.nextElementSibling;
                // li 1      li 2               li 3
    getsibling = getfirstli.nextElementSibling.nextElementSibling;
                // li 1      li 2               li 3               li 4
    getsibling = getfirstli.nextElementSibling.nextElementSibling.nextElementSibling;
                // li 1      li 2               li 3               li 4               li 5
    getsibling = getfirstli.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling;
                // li 1      li 2               li 3               li 4               li 5              null
    getsibling = getfirstli.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling;

console.log(getsibling);


// => Previous Element Sibling 
            // li 1      li 2               li 3               li 2
getsibling = getfirstli.nextElementSibling.nextElementSibling.previousElementSibling;
console.log(getsibling); 


// => Create Element 
const newli = document.createElement('li');

// => Add ID
newli.id = 'new-item';

// => Add Class 
newli.className = 'list-group-item';
newli.className = 'delete-me';
newli.className = 'list-group-item delete-me'; 

newli.classList.add('delete-i');
newli.classList.add('delete-you');
newli.classList.add('delete-we','delete-you','delete-us');


// => Add Attribute , setAttribute(attrname,value)
newli.setAttribute('title','newitme');

// newli.textContent = 'Hay';
// newli.innerText = 'Hi';
// newli.innerHTML = 'List Item 6 <a href="#" id="delete-item6" class="delete-item">delete</a>';

// const newtext = document.createTextNode('Hello World');
// console.log(newtext);
// newli.appendChild(newtext);

newli.appendChild(document.createTextNode('Have to cook'));  

const newlink = document.createElement('a');
newlink.href = "#";
newlink.id = 'delete-item6';
// newlink.className = 'delete-item';
newlink.classList.add('delete-item');

const newitalic = document.createElement('i');
newitalic.classList.add('fas','fa-trash-alt');
console.log(newitalic);

newlink.appendChild(newitalic);
newlink.appendChild(document.createTextNode(' delete'));
console.log(newlink);

newli.appendChild(newlink);
console.log(newli);


document.querySelector('ul.list-group').appendChild(newli);


// => Replace Element , replaceChild(new,old)
const oldtitleh4 = document.getElementById('tasktitle');
// console.log(oldtitleh4);

const newtitleh2 = document.createElement('h2');
newtitleh2.id = 'tasktitle';

const newcaption = document.createTextNode('All My List');
newtitleh2.appendChild(newcaption);

// console.log(newtitleh2);

const getcardfooter = document.querySelector('.card-footer');
// console.log(getcardfooter);

getcardfooter.replaceChild(newtitleh2,oldtitleh4);


// => Remove Element (self)
// const getlis = document.querySelectorAll('li');
// console.log(getlis); // NodeList(6)

// getlis[0].remove(); // li 1  
// console.log(getlis); // NodeList(6)
// getlis[1].remove(); // li 2 
// console.log(getlis.length); // 6 


// => Remove Child Element 
// const getfirstul = document.querySelector('ul');
// console.log(getfirstul);
// getfirstul.remove();

// console.log(getfirstul.children[0]); 

// getfirstul.removeChild(getfirstul.children[0]); // li 1 
// getfirstul.removeChild(getfirstul.children[1]); // li 3


// => Attribute 
const firstli = document.querySelector('li');
// console.log(firstli);
const firstchild = firstli.children[0];
console.log(firstchild);

console.log(firstchild.id); // delete-item1 
console.log(firstchild.href); // file:///home/mr-owl/Documents/Lessons/wdfbatch10/l52documentobjectmodel.html#
console.log(firstchild.title); // iamtitle
console.log(firstchild.alt); // undefined
console.log(firstchild.getAttribute('alt')); // iamalt
console.log(firstchild.getAttribute('id')); // delete-item1
console.log(firstchild.getAttribute('href')); // #
console.log(firstchild.getAttribute('title')); // iamtitle


let hasatt = firstchild.hasAttribute('href');
console.log(hasatt); // true

hasatt = firstchild.hasAttribute('hay');
console.log(hasatt); // false 


// => className Vs classList 
// console.log(firstchild.className); // delete-item 
// firstchild.className = 'delete-myself';
// firstchild.className = 'delete-item delete-myself';
// firstchild.className = 'delete-item delete-myself delete-ourserve';
// firstchild.className = 'delete-item delete-ourserve';

console.log(firstchild.classList); // DOMTokenList
console.log(firstchild.classList[0]); // delete-item 
// console.log(firstchild.classList[1]); // undefined 

firstchild.classList.add('delete-myself');
firstchild.classList.add('delete-ourserve','delete-us','delete-yourself');

firstchild.classList.remove('delete-us');
firstchild.classList.remove('delete-ourserve','delete-yourself');


if(firstchild.className === 'delete-item delete-myself'){
    console.log('Yes');
}else{
    console.log('No');
}

if(firstchild.classList.contains('delete-myself')){
    console.log('Yes');
}else{
    console.log('No');
}


// => addEventListener (eventtype,callbackfunction)
const clearbtn = document.querySelector('.clear-tasks');

// Method 1
// clearbtn.addEventListener('click',function(e){
//     // console.log('i am working');

//     // console.log(e);
//     console.log(e.target); // <a href="#" id="clearall" class="clear-tasks">Clear Tasks</a>

//     console.log(e.target.id); // clearall
//     console.log(e.target.className); // clear-tasks
//     console.log(e.target.classList); // DOMTokenList 
//     console.log(e.target.classList[0]); // clear-tasks

//     console.log(this); // <a href="#" id="clearall" class="clear-tasks">Clear Tasks</a>
//     console.log(this.id); // clearall
//     console.log(this.className); // clear-tasks
//     console.log(this.classList); // DOMTokenList
//     console.log(this.classList[0]); // clear-tasks 


//     e.preventDefault();
// });


// Method 2 
// clearbtn.addEventListener('click',myclick); 

function myclick(e){
    e.preventDefault();

    // console.log('Hello'); 
    // console.log(e.target);

    // console.log(this); 

    // e.target.innerText = 'Finished';
    // this.textContent = 'Done'; 
    // this.style.backgroundColor = 'green';


    // Coordinate Event - relative to the windows 
    // console.log(e);
    // const clientx = e.clientX;
    // const clienty = e.clientY;
    // console.log(clientx,clienty);

    // Coordinate Event - relative to the element
    const offsetx = e.offsetX;
    const offsety = e.offsetY;
    console.log(offsetx,offsety); 

}


// => Mouse Event (Pointer Event)
const clbtn = document.querySelector('.clear-tasks');

// Single Click
// clbtn.addEventListener('click',mouseeventtype);

// Double Click
// clbtn.addEventListener('dblclick',mouseeventtype);

// Mouse Down
// clbtn.addEventListener('mousedown',mouseeventtype);

// Mouse Up (sigle click)
// clbtn.addEventListener('mouseup',mouseeventtype);


const card = document.querySelector('.card');

// Mouse Enter
// card.addEventListener('mouseenter',mouseeventtype);

// Mouse Over (element to element)
// card.addEventListener('mouseover',mouseeventtype);

// Mouse Leave
// card.addEventListener('mouseleave',mouseeventtype);

// Mouse Move
// card.addEventListener('mousemove',mouseeventtype);


const headingh2 = document.querySelector('h2');

function mouseeventtype(e){
    e.preventDefault();

    // console.log('i am working');
    // console.log(`Event type = ${e.type}`);

    headingh2.textContent = `MouseX : ${e.clientX} , MouseY : ${e.clientY}`;

    document.body.style.backgroundColor = `rgba(${e.offsetX},${e.offsetY},${e.clientX},0.5)`;
}


// => Submit 
const getform = document.querySelector('.form'); 

// getform.addEventListener('submit',function(e){
//     console.log('hi');
//     console.log(`Event Type = ${e.type}`);

//     e.preventDefault();
// });


// => Input Event (KeyboardEvent)
const getinput = document.querySelector('#task');


// => Keydown
// getinput.addEventListener('keydown',inputeventtype);
// => Keypress
// getinput.addEventListener('keypress',inputeventtype);

// => Keyup
// getinput.addEventListener('keyup',inputeventtype);
// => Input
// getinput.addEventListener('input',inputeventtype);

// => Focus 
// getinput.addEventListener('focus',inputeventtype);

// => Blur
// getinput.addEventListener('blur',inputeventtype);


// => Copy (ctl+c)  (right click+copy)
// getinput.addEventListener('copy',inputeventtype);

// => Cut (ctl+x)  (right click+cut)
// getinput.addEventListener('cut',inputeventtype);

// => Paste (ctl+v)  (right click+paste)
// getinput.addEventListener('paste',inputeventtype);

function inputeventtype(e){
    // console.log(e.target);
    // console.log(this);

    console.log(`Event type = ${e.type}`);
    // console.log(e.target.value);
    // console.log(this.value);
    console.log(getinput.value);
}


// => Event Bubbling  (child element to parent element, up)
// document.querySelector('.card-title').addEventListener('click',function(){
//     console.log('i am card-title');
// });

// document.querySelector('.card-header').addEventListener('click',function(){
//     console.log('i am card-header');
// });

// document.querySelector('.card').addEventListener('click',function(){
//     console.log('i am card');
// });


// => Event Delegation 
const getdeleteitem = document.querySelector('.delete-item');
// console.log(getdeleteitem); // a tag 

// a tag 
// getdeleteitem.addEventListener('click',function(){
//     // console.log('i am delete item'); 

//     // console.log(e.target); // click to delete = a tag, click to trash = i tag 
//     console.log(this); // click to delete = a tag, click to trash = a tag
// });


// => Event Delegation (parent to child element, down)
document.body.addEventListener('click',eventdeleg);

function eventdeleg(e){
    // console.log(e.target);
    // console.log(e.target.className);

    // if(e.target.className === 'fas fa-trash-alt'){
    //     console.log('i am working, i am trash.');
    // }

    // if(e.target.classList.contains('list-group-item')){
    //     console.log('i am list item');
    // }
                // i         a 
    // console.log(e.target.parentElement);
    console.log(e.target.parentElement.className); // delete-item delete-myself

                // i             a (not working)
    // if(e.target.parentElement.className === 'delete-item'){
    //     console.log('i am a tag');
    // }

                // i             a 
    if(e.target.parentElement.classList.contains('delete-item')){
        // console.log('i am a tag');

        //  i 
        // e.target.remove(); 

        //      i       a 
        // e.target.parentElement.remove();

        //      i       a       li 
        e.target.parentElement.parentElement.remove();

        // removeli();

            // a 
    }else if(e.target.classList.contains('delete-item')){
        // a 
        // e.target.remove();

        // a        li 
        e.target.parentElement.remove();

        // removeli();        
    }

    
}


// => Form Data  
document.querySelector('#form').addEventListener('submit',function(e){


// (1) call back 
// (2) change array 
// (3) array push 
// (4) JSON change 
// (5) localStorage Save  

    e.preventDefault();
    // console.log('i am working'); 

    const getnewtask = document.getElementById('task').value;
    // console.log(getnewtask);

    // localStorage.clear();
    let alltasks;

    if(localStorage.getItem('mytasks')===null){
        alltasks = [];
    }else{
        alltasks = JSON.parse(localStorage.getItem('mytasks'));
        // console.log(alltasks);       // before convert ['have to go'], after ['have to go', 'have to eat']
        // console.log(typeof alltasks);    // before convert string, after object
    }
    alltasks.push(getnewtask);

    localStorage.setItem('mytasks',JSON.stringify(alltasks));

    document.getElementById('task').value = "";
    document.getElementById('task').focus();

    // clear  li 
    document.querySelector('ul.list-group').innerHTML = "";

    // add new li datas 
    newlitodom();



});


// console.log(localStorage.getItem('mytasks'));
// console.log(typeof localStorage.getItem('mytasks'));

// console.log(JSON.parse(localStorage.getItem('mytasks')));
// console.log(typeof JSON.parse(localStorage.getItem('mytasks')));


// const getmytasks = JSON.parse(localStorage.getItem('mytasks'));

// getmytasks.forEach((getmytask)=>{
//     console.log(getmytask);
// });


// => 1 create new li, existing data   
// => 2 new task, ui show 

function newlitodom(){

    // clear li 
    document.querySelector('ul.list-group').innerHTML = "";

    const getalltasks = JSON.parse(localStorage.getItem('mytasks'));
    // console.log(typeof getalltasks);

    getalltasks.forEach(function(getalltask,idx){
        // console.log(getalltask); 

        const li = document.createElement('li');
        li.id = 'new-item';
        li.classList.add('list-group-item');
        li.appendChild(document.createTextNode(getalltask));

        const link = document.createElement('a');
        link.href = 'javascript:void(0);';
        link.id = `delete-item${++idx}`;
        link.classList.add('delete-item');

        const italic = document.createElement('i');
        italic.classList.add('fas','fa-trash-alt'); 

        link.appendChild(italic);
        link.appendChild(document.createTextNode('delete'));

        li.appendChild(link);

        // console.log(link);
        // console.log(li);

        document.querySelector('ul.list-group').appendChild(li);
    });

}

// => DOMContentLoaded
document.addEventListener('DOMContentLoaded',newlitodom);

// Remove Li & Single Data
function removeli(){
    let getdata = JSON.parse(localStorage.getItem("mytasks"));
    console.log(getdata);

    // let reli = getdata.localStorage.clear('mytasks'[0]);
    // console.log(reli); 

    // localStorage.removeItem("mytasks");
}

removeli();

// Clear All UI & Data
const getbtn = document.querySelector('a.clear-tasks');
console.log(getbtn);

getbtn.addEventListener('click',function(){
    // console.log('Hello');

    // clear li 
    document.querySelector('ul.list-group').innerHTML = "";
    localStorage.clear();
});

