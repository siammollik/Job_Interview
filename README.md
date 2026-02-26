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



