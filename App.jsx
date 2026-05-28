import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const buscarUsuarios = () => {
    axios.get('http://localhost:5000/api/usuarios')
      .then(response => {
        setUsuarios(response.data);
      })
      .catch(error => {
        console.error("Erro ao buscar usuários:", error);
      });
  };
  useEffect(() => {
    buscarUsuarios();
  }, []);
  const lidarComEnvio = (e) => {
    e.preventDefault(); // Evita a página de recarregar
    if (!nome || !email) {
      setMensagem("Por favor, preencha todos os campos.");
      return;
    }
    axios.post('http://localhost:5000/api/usuarios', { nome, email })
      .then(response => {
        setMensagem("Usuário cadastrado com sucesso!");
        setNome(''); // Limpa o campo nome
        setEmail(''); // Limpa o campo email
        buscarUsuarios(); // Atualiza a lista na tela com o novo usuário
      })
      .catch(error => {
        console.error("Erro ao salvar:", error);
        setMensagem("Erro ao salvar usuário no banco.");
      });
  };
  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif', padding: '20px', border: '1px solid #ccc', borderRadius: '0px' }}>
      <h2 style={{ textAlign: 'center' }}>Cadastro de Usuários para o mongoDB</h2>

      { }
      <form onSubmit={lidarComEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={{ padding: '8px', borderRadius: '0px', border: '1px solid #ccc' }}
        />
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: '8px', borderRadius: '0px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '0px', cursor: 'pointer' }}>
          Salvar no Banco
        </button>
      </form>
      {mensagem && <p style={{ textAlign: 'center', color: 'blue', fontWeight: 'bold' }}>{mensagem}</p>}
      <hr style={{ margin: '20px 0' }} />
      {}
      <h3>Usuários Cadastrados:</h3>
      {usuarios.length === 0 ? (
        <p>Nenhum usuário encontrado no banco de dados.</p>
      ) : (
        <ul style={{ paddingLeft: '20px' }}>
          {usuarios.map((usuario) => (
            <li key={usuario._id} style={{ marginBottom: '10px' }}>
              <strong>{usuario.nome}</strong> - {usuario.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default App;