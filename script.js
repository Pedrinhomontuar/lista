const inputTarefa = document.querySelector ('#input-tarefa');
const btnAdicionar = document.querySelector ('#btn-adicionar');
const listaTarefas = document.querySelector ('#lista-tarefas');
const vazio = document.querySelector ('#vazio');
const filtros = document.querySelectorAll('.filtro');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroAtivo = 'todas'

 function salvar() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
 }

 function renderizar() {
    listaTarefas.innerHTML = ''

 const filtradas = tarefas.filter(function(tarefa) {
    if (filtroAtivo === 'pendentes') return !tarefa.concluida
    if (filtroAtivo === 'concluidas') return tarefa.concluida
    return true
 })

 vazio.style.display = filtradas.length === 0 ? 'block' : 'none'

 filtradas.forEach(function(tarefa) {
    const li = document.createElement('li')
    li.className = `tarefa ${tarefa.concluida ? 'concluida' : ''}`

    li.innerHTML = `
        <input type="checkbox" ${tarefa.concluida ? 'checked' : ''} data-id="${tarefa.id}">
        <span>${tarefa.texto}</span>
        <button data-id="${tarefa.id}">Excluir</button>
    `
    listaTarefas.appendChild(li)
 })
}

function adicionar() {
    const texto = inputTarefa.value.trim()
    if (texto === '') return

    tarefas.push({
        id: Date.now(),
        texto: texto,
        concluida: false
    })

    inputTarefa.value = ''
    salvar()
    renderizar()
}

btnAdicionar.addEventListener('click', adicionar)

inputTarefa.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        adicionar()
    }
})

listaTarefas.addEventListener('click', function(e) {
    const id = Number(e.target.dataset.id)
    
    if (e.target.tagName === 'BUTTON') {
        tarefas = tarefas.filter(function(t) { return t.id !== id })
        salvar()
        renderizar()
}

    if (e.target.tagName === 'INPUT') {
        tarefas = tarefas.map(function(t) {
            if (t.id === id) return {...t, concluida: !t.concluida }
            return t
            })
            salvar()
            renderizar()
    }
})

filtros.forEach(function(filtro) {
    filtro.addEventListener('click', function() {
        document.querySelector('.filtro.ativo').classList.remove('ativo')
        filtro.classList.add('ativo')
        filtroAtivo = filtro.dataset.filtro
        renderizar()
    })
})

renderizar()