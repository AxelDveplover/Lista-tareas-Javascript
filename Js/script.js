function agregarTarea(){

    //obtenemos el valor del campo de tarea con value 
    let nuevaTareaTexto = document.getElementById("nuevaTarea").value;


    //validamos q el valor no sea vacio

    if (nuevaTareaTexto === ""){
        alert("Por favor, Ingrese una nueva tarea");
        return;
    }

    //crear elemento en la lista
    let nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = nuevaTareaTexto + " ";

    //crear boton Eliminar
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.onclick = function(){ nuevaTarea.remove();}

    //Agregar boton eliminar al elemento de la lista
    nuevaTarea.appendChild(botonEliminar);


    //Agregar el elemento / la lista de tarea
    document.getElementById("listaTarea").appendChild(nuevaTarea);

    //limpiar el cuadro de texto del nombre de la tarea}

    document.getElementById("nuevaTarea").value = "";
}
