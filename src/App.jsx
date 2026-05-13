import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [empresas, setEmpresas] = useState([
  'Empresa Alpha',
  'Empresa Beta',
  'Empresa Gamma'
])

const [novaEmpresa, setNovaEmpresa] = useState('')


useEffect(() => {

  const empresasSalvas =
    localStorage.getItem('empresas')

  if(empresasSalvas){
    setEmpresas(JSON.parse(empresasSalvas))
  }

}, [])

useEffect(() => {

  localStorage.setItem(
    'empresas',
    JSON.stringify(empresas)
  )

}, [empresas])
function adicionarEmpresa(){
    function removerEmpresa(index){
      function editarEmpresa(index){

  const novoNome =
    prompt('Editar empresa:')

  if(!novoNome) return

  const novaLista = [...empresas]

  novaLista[index] = novoNome

  setEmpresas(novaLista)
}

  const novaLista =
    empresas.filter((_, i) => i !== index)

  setEmpresas(novaLista)
}

  if(!novaEmpresa) return

  setEmpresas([
    ...empresas,
    novaEmpresa
  ])

  setNovaEmpresa('')
}

  return (

    <div className="app">

      <aside className="sidebar">

        <h2>SN Admin</h2>

        <ul>
          <li>Empresas</li>
          <li>Tabela</li>
          <li>Lançamentos</li>
          <li>Exportar CSV</li>
        </ul>

      </aside>

      <main className="content">

        <h1>Administrador SN</h1>

        <p>Sistema Simples Nacional Online</p>

        <div className="cards">

          <div className="card">
            <h3>Empresas</h3>
            <p>12 cadastradas</p>
          </div>

          <div className="card">
            <h3>Lançamentos</h3>
            <p>48 realizados</p>
          </div>

          <div className="card">
            <h3>Exportações</h3>
            <p>CSV disponível</p>
          </div>

        </div><div className="formulario">

  <input
    type="text"
    placeholder="Nome da empresa"
    value={novaEmpresa}
    onChange={(e) => setNovaEmpresa(e.target.value)}
  />

  <button onClick={adicionarEmpresa}>
    Adicionar
  </button>

</div>
<div className="tabela">

  <h2>Empresas</h2>

  <table>

    <thead>
      <tr>
        <th>Nome</th>
        <th>Status</th>
        <th>Ações</th>
      </tr>
    </thead>

    <tbody>

      {empresas.map((empresa, index) => (

        <tr key={index}>
          <td>{empresa}</td>
          <td>Ativa</td>
<td>
<button
  onClick={() => editarEmpresa(index)}
  className="btnEditar"
>
  Editar
</button>

<button
  onClick={() => removerEmpresa(index)}
  className="btnExcluir"
>
  Excluir
</button>

</td>
        </tr>

      ))}

    </tbody>

  </table>

</div>
      </main>

    </div>

  )
}

export default App