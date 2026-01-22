function greetUser() {
    var name = document.getElementById("username").value;

    if (name !== "") {
        document.getElementById("greeting").innerText = "Hello, " + name;
    }
}

function changeColor(color) {
    var boxes = document.getElementsByClassName("color-box");

    // Reset all boxes
    for (var i = 0; i < boxes.length; i++) {
        boxes[i].style.backgroundColor = "white";
        boxes[i].style.color = "black";
    }

    // Change clicked box color
    event.target.style.backgroundColor = color;
    event.target.style.color = "white";
}
