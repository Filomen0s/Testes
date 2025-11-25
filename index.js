const salvarUsuario = document.getElementById('salvar').addEventListener('click', () => {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    fetch('http://localhost:3000/insert', {
        headers: { 'content-type': 'application/json' },
        method: 'POST',
        body: JSON.stringify({
            nome: nome,
            email: email,
        })
    })

    .then(response => response.json(), alert('Usuário salvo com sucesso! ✅'))
    .catch(err => {}); 
    


    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';

});

const listarUsuarios = document.getElementById('listar').addEventListener('click', async () => {
    const response = await fetch('http://localhost:3000/insert');
    const usuarios = await response.json();
    console.log(usuarios);
});

