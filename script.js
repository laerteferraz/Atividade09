  function addText(){
                console.log("Hello World")
                window.document.getElementById("paragrafo").innerHTML = "SEJA BEM VINDO!!!"
                window.document.getElementById("paragrafo").style.color = "green"
            }
            function addTextVermelho(){
                window.document.getElementById("paragrafo").innerHTML = "VOCÊ ESTÁ CLICANDO DUAS VEZES!!!"
                window.document.getElementById("paragrafo").style.color = "red"
                window.document.getElementById("botao").style.background = "blue"
            }