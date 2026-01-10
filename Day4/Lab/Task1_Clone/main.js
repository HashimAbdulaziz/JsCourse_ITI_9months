function cloneWithRandomColor(e){
        var other = e.target.cloneNode(true);
        other.style.backgroundColor = `rgb(${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)})`;      
        // make it un clickable
        other.style.pointerEvents = "none";
        other.removeAttribute("onclick");

        
        document.getElementById("container").appendChild(other);

}