// paso 1 seleccionar mis elementos que voy a ocupar 

let itemInput = document.getElementById('itemInput');
let addItemButton = document.getElementById('addItemButton');
let itemList = document.getElementById('itemList');

// paso 2 crear mi funcion 
function addItemButtonClik () {
    let itemText = itemInput.value;

    let newItem = document.createElement ('li');

    // crear un elemento span de html 
    let textSpan = document.createElement ('span');
    textSpan.textContent = itemText;
    newItem.appendChild(textSpan)

    //crear el boton eliminar 
    let deleteButton = document.createElement('button');
    deleteButton.textContent = 'Eliminar'
    

    deleteButton.addEventListener('click', function(){
        newItem.remove();
    })

    newItem.appendChild(deleteButton)
    itemList.appendChild(newItem)
    itemInput.value = ''
}

//agregamos el evento escuchador click y le asignamos nuestra funcion que creamos 
addItemButton.addEventListener('click', addItemButtonClik)