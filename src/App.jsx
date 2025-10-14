import { useForm } from 'react-hook-form'
import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const { register, handleSubmit } = useForm()
  const [agenda, setAgenda] = useState([])

  useEffect(() => {
    // se houver dados salvos em localStorage
    if (localStorage.getItem("agenda")) {
      const agenda2 = JSON.parse(localStorage.getItem("agenda"))
      setAgenda(agenda2)
      console.log(agenda2)
    }
  }, [])

  function cadastraCompromisso(data) {
    const novo = {
      descricao: data.descricao,
      dia: data.dia,
      hora: data.hora,
      tipo: data.tipo
    }

    const agenda2 = [...agenda, novo]
    setAgenda(agenda2)
    alert("Ok! Compromisso Cadastrado com Sucesso")

    localStorage.setItem("agenda", JSON.stringify(agenda2))
  }

  const listaAgenda = agenda.map(compromisso => (
    <tr>
      <td>{compromisso.descricao}</td>
      <td>{compromisso.dia}</td>
      <td>{compromisso.hora}</td>
      <td>{compromisso.tipo}</td>
    </tr>
  ))

  return (
    <>
      <header>
        <img src="./logo.png" alt="Logo da Agenda" />
        <div>
          <h1>Agenda de Compromissos Pessoais</h1>
          <h2>Cadastro de Compromissos da Semana</h2>
        </div>
      </header>
      <form onSubmit={handleSubmit(cadastraCompromisso)}>
        <p>
          <label htmlFor="descricao">Descrição: </label>
          <input type="text" id="descricao"
            {...register("descricao")} required />
        </p>
        <p>
          <label htmlFor="dia">Data: </label>
          <input type="date" id="dia"
            {...register("dia")} required />
        </p>
        <p>
          <label htmlFor="hora">Hora: </label>
          <input type="time" id="hora"
            {...register("hora")} required />
        </p>
        <p>
          <label htmlFor="tipo">Tipo: </label>
          <select id="tipo" {...register("tipo")} required>
            <option value="Select">-- Selecione --</option>
            <option value="Profissional">Profissional</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Faculdade">Faculdade</option>
          </select>
        </p>
        <input type="submit" value="Cadastrar" className='btn submit' />
        <input type="reset" value="Limpar" className='btn reset' />
      </form>
      <main>
        <h2 className='centro'>Lista dos Compromissos Cadastrados</h2>
        <table>
          <thead>
            <tr>
              <th>Compromisso</th>
              <th>Data</th>
              <th>Hora</th>
              <th>Tipo</th>
            </tr>
          </thead>
          <tbody>
            {listaAgenda}
          </tbody>
        </table>
      </main>
    </>
  )
}

export default App

/*
Exercícios
--------------------------------
1. Limpar o form a cada inclusão (reset)
2. Ao iniciar, posicionar o foco no campo descrição
3. Acrescentar um botão "Limpar Agenda" e, após confirmação,
   remover os dados de localStorage
4. onReset para limpar os campos
*/
