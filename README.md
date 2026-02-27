**### 1.What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer To The Question No:1

1.1  getElementByID--Works with a specific element.
Ex_:const title = document.getElementById("ID Name");
*Works with specific elements and cannot be looped over.and will return the specified element

1.2  getElementsByClassName--Works with all elements with the same name.
Ex_:const items = document.getElementByClassName("Class Name");
*It works with multiple elements. It can be looped over, and returns a total html collection.

1.3  querySelector--Working with the first element using CSS selectors.
Ex_:const firstBox = document.querySelector("box");
*Works with a specific class or ID from a larger collection.Works with the first element from the total collection.
It cannot be looped and returns a specific element.

1.4  querySelectorAll--Works with all matching elements using CSS selectors.
Ex_:const allBox = document.querySelectorAll(".box");
*In the case of a query selector all, it works with all items from a collection with a specific class or ID and returns a nodelist. It can be looped over

**### 2.How do you create and insert a new element into the DOM?
Answer To The Question No:2
                 ----EXAMPLE-----
const newDiv = document.creatElement("div"); //creat element
newDiv.innerText = "Hello Siam Mollik"; //set innerText
const mollik = document.getElementById("siam") //get the parent
mollik.appendChild(newDiv); //append parentNode

**### 3.What is Event Bubbling? And how does it work?
Answer To The Question No:3

Event bubbling is a process where an event, such as a click on an element, 
is first executed on that element and then works its way up to its parent and grandparent and documents.


**### 4.What is Event Delegation in JavaScript? Why is it useful?
Answer To The Question No:4

The process in which we can work with child elements by setting event listeners on the parent element, and do not have to set event listeners on specific child elements. This process is called event delegation.


**### 5. What is the difference between preventDefault() and stopPropagation() methods?
Answer To The Question No:5 

This system works by preventing default. Basically, when we click on a link, by default the browser opens it on another page. But if we use the preventing default method, it opens on that page instead of taking it to another page.










