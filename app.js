
btn.addEventListener("click",function(){
    var input = document.getElementById("Inp").value
    var div1 = document.getElementById("div")
    var div = document.createElement('P')
    div.style.marginLeft = "50px"
    div.style.paddingBottom = "10px"
    div.style.maxWidth= "240px"
    div.style.display = "flex"
    div.style.justifyContent = "space-between"
    div.style.fontFamily = "verdana"
    var textkabutton = document.createElement('button')
    textkabutton.innerText = 'delete'
    textkabutton.style.backgroundColor = "blue"
    textkabutton.style.borderRadius = "3px"
    textkabutton.style.marginLeft = "10px"
    textkabutton.style.color = "white"
    textkabutton.style.borderColor = "blue"
    textkabutton.onclick = function(){
        div.remove()
    }
    
    var ptext = document.createTextNode(input)
    
    div.appendChild(ptext)
    div.appendChild(textkabutton)
    div1.appendChild(div)

})
