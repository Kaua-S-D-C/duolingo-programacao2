function login(){
const email = document.getElementById("login").value
const password = document.getElementById("senha").value
if (email == "kauasantoscarmo2010@gmail.com" && password == "coxinha"){
    alert ("Login feito com sucesso.")
    window.location.href="index1.html"
}
else{
    alert("credenciais erradas.")
}


{
  
}
}
function mostrarSenha() {
  const inputSenha = document.getElementById("senha");
  const botao = document.getElementById("toggle-senha");

  if (inputSenha.type === "password") {
    inputSenha.type = "text";
    botao.textContent = "🙈";
  } else {
    inputSenha.type = "password";
    botao.textContent = "👁️";
  }
}
