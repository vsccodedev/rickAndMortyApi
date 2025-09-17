const form = document.getElementById("formBuscar");
const labelResultado = document.getElementById("resultado");
const labelImage = document.getElementById("image")


form.addEventListener("submit", async (e) => {
  e.preventDefault();
  limparImg();

  if(idPersonagem.value === ""){
    alert("Digite um ID para continuar.")
    labelResultado.innerHTML = "";
    idPersonagem.focus();
    return;
  }

  const id = document.getElementById("idPersonagem").value;
  const url = `https://rickandmortyapi.com/api/character/${id}`;

  try {
    // Validação erro
    const res = await fetch(url);
        if(!res.ok) {
            throw new Error("Personagem não encontrado!");
        }

    const data = await res.json();
    if(!data || !data.name) {
        throw new Error("Não foi possível encontrar esse personagem!")
    }

    labelResultado.innerHTML = `
        <b>Nome:</b> <span style="font-size:22px;">${data.name}</span> |  
        <b>Status:</b> <span style="font-size:22px;">${data.status}</span> |  
        <b>Espécie:</b> <span style="font-size:22px;">${data.species}</span>
        `;
    
    const imageUrl = data.image;
    const imageElement = document.createElement('img');
    imageElement.src = imageUrl;
    labelImage.appendChild(imageElement)
    
    console.log(`Id do personagem: ${data.id}`);
    

  } catch (error) {
    labelResultado.innerHTML = `<i>Erro: ${error.message}</>`;
    console.log(error);
  }
    limparCampos();

});

function limparImg() {
    labelImage.innerHTML = "";
}

function limparCampos() {
    document.getElementById("idPersonagem").value = "";
    idPersonagem.focus();
}

