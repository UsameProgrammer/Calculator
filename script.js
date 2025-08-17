var quality = document.getElementById("quality")
var result = document.getElementById("result")
var operation = document.getElementById("operation")
operation.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9+\-*/().%^]/g, "")
})
quality.addEventListener("click" , function(){
    try{
        let output 
        var exp = operation.value.trim()
        var prevResult = result.textContent.trim()
        if (exp == ""){
            result.innerHTML = prevResult || 0
        }
        if (prevResult !== "" && /^[+\-*/]/.test(exp)){
            exp = prevResult + exp
        }
        output = eval(exp)
        if (exp !== ""){
            result.innerHTML = output
        }
    }catch (e){
        result.innerHTML = 0
    }
    document.getElementById("operation").value = ""
})
document.querySelectorAll(".numbers button").forEach(function(btn){
    btn.addEventListener("click" , function(){
        if (btn.id == "pan"){
            if (operation.value.startsWith("-" , 0)){
                operation.value = operation.value.slice(1)
            }else {
                operation.value = "-" + operation.value
            }
        }else {
            operation.value += btn.textContent
        }
    })
})
document.querySelectorAll(".basic-operations button").forEach(function(btn){
    btn.addEventListener("click" , function(){
        if (btn.id == "mult"){
            operation.value += "*"
        }else if (btn.id == "backSpace"){
            operation.value = operation.value.slice(0, -1)
        }else if (btn.id !== "quality"){
            operation.value += btn.textContent    
        }
    })
})
document.querySelectorAll(".additional-operations button").forEach(function(btn){
    btn.addEventListener("click" , function(){
        if (btn.id == "reset" || btn.id == "res"){
            result.innerHTML = ""
            operation.value = ""
        }else if (btn.id == "half"){
            result.innerHTML = 1/operation.value
            operation.value = "" 
        }else if (btn.id == "pow"){
            result.innerHTML = Math.pow(operation.value, 2)
            operation.value = ""
        }else if (btn.id == "sqr"){
            result.innerHTML = Math.sqrt(operation.value)
            operation.value = ""
        }else if (btn.id == "prc"){
            result.innerHTML = operation.value / 100
            operation.value = ""
        }
    })
})