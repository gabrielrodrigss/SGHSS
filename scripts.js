let currentUserType = 'paciente';
let currentUser = null;

const modalContents = {
    'agendarConsulta': {
        title: 'Agendar Consulta',
        body: `
                    <div class="info-section">
                        <h4>Nova Consulta</h4>
                        <div class="form-group">
                            <label>Especialidade</label>
                            <select>
                                <option>Cardiologia</option>
                                <option>Ortopedia</option>
                                <option>Pediatria</option>
                                <option>Dermatologia</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Data</label>
                            <input type="date">
                        </div>
                        <div class="form-group">
                            <label>Horário</label>
                            <input type="time">
                        </div>
                        <button class="btn-secondary" style="width:100%;">Confirmar Agendamento</button>
                    </div>
                    <div class="info-section">
                        <h4>Próximas Consultas</h4>
                        <table>
                            <tr>
                                <th>Data</th>
                                <th>Especialidade</th>
                                <th>Status</th>
                            </tr>
                            <tr>
                                <td>05/10/2025 14:00</td>
                                <td>Cardiologia</td>
                                <td><span class="status-badge status-confirmado">Confirmado</span></td>
                            </tr>
                            <tr>
                                <td>12/10/2025 10:30</td>
                                <td>Ortopedia</td>
                                <td><span class="status-badge status-agendado">Agendado</span></td>
                            </tr>
                        </table>
                    </div>
                `
    },
    'historicoClinico': {
        title: 'Histórico Clínico',
        body: `
                    <div class="info-section">
                        <h4>Informações do Paciente</h4>
                        <div class="info-item"><span>Nome:</span><span>João Silva</span></div>
                        <div class="info-item"><span>CPF:</span><span>123.456.789-00</span></div>
                        <div class="info-item"><span>Data de Nascimento:</span><span>15/05/1985</span></div>
                        <div class="info-item"><span>Tipo Sanguíneo:</span><span>O+</span></div>
                    </div>
                    <div class="info-section">
                        <h4>Últimas Consultas</h4>
                        <div class="info-item"><span>20/08/2025</span><span>Consulta Cardiológica - Dr. Pedro Santos</span></div>
                        <div class="info-item"><span>15/07/2025</span><span>Check-up Anual - Dra. Maria Costa</span></div>
                        <div class="info-item"><span>03/06/2025</span><span>Dermatologia - Dr. Carlos Lima</span></div>
                    </div>
                    <div class="info-section">
                        <h4>Exames Recentes</h4>
                        <div class="info-item"><span>Hemograma Completo</span><span>18/08/2025 - <a href="#">Ver Resultado</a></span></div>
                        <div class="info-item"><span>Raio-X Tórax</span><span>10/07/2025 - <a href="#">Ver Resultado</a></span></div>
                    </div>
                `
    },
    'teleconsulta': {
        title: 'Teleconsulta',
        body: `
                    <div class="info-section">
                        <h4>Consulta Online Agendada</h4>
                        <div class="info-item"><span>Médico:</span><span>Dr. Pedro Santos - Cardiologia</span></div>
                        <div class="info-item"><span>Data/Hora:</span><span>30/09/2025 às 15:00</span></div>
                        <div class="info-item"><span>Duração:</span><span>30 minutos</span></div>
                    </div>
                    <div class="video-call-section">
                        <div class="video-placeholder">🎥 Videochamada Segura</div>
                        <div class="video-controls">
                            <button class="btn-video start">Iniciar Consulta</button>
                            <button class="btn-video end">Encerrar</button>
                        </div>
                    </div>
                    <div class="info-section">
                        <h4>Teleconsultas Anteriores</h4>
                        <div class="info-item"><span>15/09/2025</span><span>Dra. Ana Lima - Dermatologia</span></div>
                        <div class="info-item"><span>05/09/2025</span><span>Dr. Carlos Souza - Clínico Geral</span></div>
                    </div>
                `
    },
    'meusDados': {
        title: 'Meus Dados',
        body: `
                    <div class="info-section">
                        <h4>Dados Pessoais</h4>
                        <div class="form-group">
                            <label>Nome Completo</label>
                            <input type="text" value="João Silva">
                        </div>
                        <div class="form-group">
                            <label>CPF</label>
                            <input type="text" value="123.456.789-00" disabled>
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" value="joao.silva@email.com">
                        </div>
                        <div class="form-group">
                            <label>Telefone</label>
                            <input type="tel" value="(62) 98765-4321">
                        </div>
                        <button class="btn-secondary" style="width:100%;">Salvar Alterações</button>
                    </div>
                `
    },
    'notificacoes': {
        title: 'Notificações',
        body: `
                    <div class="info-section">
                        <h4>Notificações Recentes</h4>
                        <div class="info-item"><span>🔔 Hoje</span><span>Lembrete: Consulta amanhã às 14:00</span></div>
                        <div class="info-item"><span>📋 Ontem</span><span>Resultado de exame disponível</span></div>
                        <div class="info-item"><span>💊 25/09</span><span>Nova receita digital disponível</span></div>
                        <div class="info-item"><span>📅 20/09</span><span>Consulta confirmada com sucesso</span></div>
                    </div>
                `
    },
    'receitas': {
        title: 'Receitas Digitais',
        body: `
                    <div class="info-section">
                        <h4>Receitas Ativas</h4>
                        <table>
                            <tr>
                                <th>Data</th>
                                <th>Medicamento</th>
                                <th>Médico</th>
                                <th>Ação</th>
                            </tr>
                            <tr>
                                <td>20/09/2025</td>
                                <td>Losartana 50mg</td>
                                <td>Dr. Pedro Santos</td>
                                <td><button class="btn-secondary">Visualizar</button></td>
                            </tr>
                            <tr>
                                <td>15/08/2025</td>
                                <td>Omeprazol 20mg</td>
                                <td>Dra. Maria Costa</td>
                                <td><button class="btn-secondary">Visualizar</button></td>
                            </tr>
                        </table>
                    </div>
                `
    },
    'agendaProfissional': {
        title: 'Minha Agenda',
        body: `
                    <div class="info-section">
                        <h4>Agenda de Hoje - 29/09/2025</h4>
                        <table>
                            <tr>
                                <th>Horário</th>
                                <th>Paciente</th>
                                <th>Tipo</th>
                                <th>Status</th>
                            </tr>
                            <tr>
                                <td>09:00</td>
                                <td>Maria Santos</td>
                                <td>Presencial</td>
                                <td><span class="status-badge status-confirmado">Confirmado</span></td>
                            </tr>
                            <tr>
                                <td>10:30</td>
                                <td>João Silva</td>
                                <td>Teleconsulta</td>
                                <td><span class="status-badge status-agendado">Agendado</span></td>
                            </tr>
                            <tr>
                                <td>14:00</td>
                                <td>Ana Costa</td>
                                <td>Presencial</td>
                                <td><span class="status-badge status-confirmado">Confirmado</span></td>
                            </tr>
                        </table>
                        <button class="btn-secondary" style="width:100%; margin-top:15px;">Gerenciar Disponibilidade</button>
                    </div>
                `
    },
    'prontuarios': {
        title: 'Prontuários',
        body: `
                    <div class="info-section">
                        <h4>Atualizar Prontuário</h4>
                        <div class="form-group">
                            <label>Buscar Paciente</label>
                            <input type="text" placeholder="Nome ou CPF do paciente">
                        </div>
                        <div class="form-group">
                            <label>Anamnese</label>
                            <textarea placeholder="Queixa principal, história da doença atual..."></textarea>
                        </div>
                        <div class="form-group">

                            <div class="form-group">
                            <label>Exame Físico</label>
                            <textarea placeholder="Descrição do exame físico..."></textarea>
                        </div>
                        <div class="form-group">
                            <label>Conduta</label>
                            <textarea placeholder="Plano terapêutico, medicações, orientações..."></textarea>
                        </div>
                        <button class="btn-secondary" style="width:100%;">Salvar Prontuário</button>
                    </div>
                    <div class="info-section">
                        <h4>Prontuários Recentes</h4>
                        <div class="info-item"><span>28/09/2025</span><span>Maria Santos - Acompanhamento Cardiológico</span></div>
                        <div class="info-item"><span>25/09/2025</span><span>João Silva - Retorno Ortopedia</span></div>
                        <div class="info-item"><span>20/09/2025</span><span>Ana Costa - Check-up Geral</span></div>
                    </div>
                `
    },
    'emitirReceita': {
        title: 'Emitir Receita',
        body: `
                    <div class="info-section">
                        <h4>Nova Receita</h4>
                        <div class="form-group">
                            <label>Paciente</label>
                            <input type="text" placeholder="Nome ou CPF do paciente">
                        </div>
                        <div class="form-group">
                            <label>Medicamento</label>
                            <input type="text" placeholder="Ex: Losartana 50mg">
                        </div>
                        <div class="form-group">
                            <label>Posologia</label>
                            <textarea placeholder="Ex: 1 comprimido 2x ao dia por 30 dias"></textarea>
                        </div>
                        <button class="btn-secondary" style="width:100%;">Gerar Receita Digital</button>
                    </div>
                    <div class="info-section">
                        <h4>Receitas Emitidas Recentemente</h4>
                        <div class="info-item"><span>28/09/2025</span><span>João Silva - Omeprazol 20mg</span></div>
                        <div class="info-item"><span>22/09/2025</span><span>Maria Santos - Atorvastatina 10mg</span></div>
                    </div>
                `
    },
    'teleconsultaProfissional': {
        title: 'Telemedicina',
        body: `
                    <div class="info-section">
                        <h4>Próxima Consulta Online</h4>
                        <div class="info-item"><span>Paciente:</span><span>João Silva</span></div>
                        <div class="info-item"><span>Horário:</span><span>29/09/2025 - 10:30</span></div>
                    </div>
                    <div class="video-call-section">
                        <div class="video-placeholder">🎥 Videochamada Segura</div>
                        <div class="video-controls">
                            <button class="btn-video start">Iniciar Consulta</button>
                            <button class="btn-video end">Encerrar</button>
                        </div>
                    </div>
                    <div class="info-section">
                        <h4>Consultas Recentes</h4>
                        <div class="info-item"><span>27/09/2025</span><span>Ana Costa - Teleconsulta Dermatológica</span></div>
                        <div class="info-item"><span>25/09/2025</span><span>Maria Santos - Teleconsulta Cardiologia</span></div>
                    </div>
                `
    },
    'pacientes': {
        title: 'Meus Pacientes',
        body: `
                    <div class="info-section">
                        <h4>Lista de Pacientes</h4>
                        <table>
                            <tr>
                                <th>Nome</th>
                                <th>CPF</th>
                                <th>Última Consulta</th>
                            </tr>
                            <tr>
                                <td>João Silva</td>
                                <td>123.456.789-00</td>
                                <td>20/09/2025</td>
                            </tr>
                            <tr>
                                <td>Maria Santos</td>
                                <td>987.654.321-00</td>
                                <td>15/09/2025</td>
                            </tr>
                        </table>
                    </div>
                `
    },
    'solicitarExames': {
        title: 'Solicitar Exames',
        body: `
                    <div class="info-section">
                        <h4>Nova Solicitação</h4>
                        <div class="form-group">
                            <label>Paciente</label>
                            <input type="text" placeholder="Nome ou CPF do paciente">
                        </div>
                        <div class="form-group">
                            <label>Tipo de Exame</label>
                            <select>
                                <option>Hemograma</option>
                                <option>Raio-X</option>
                                <option>Ressonância Magnética</option>
                                <option>Tomografia</option>
                            </select>
                        </div>
                        <button class="btn-secondary" style="width:100%;">Solicitar Exame</button>
                    </div>
                    <div class="info-section">
                        <h4>Exames Solicitados Recentemente</h4>
                        <div class="info-item"><span>27/09/2025</span><span>Maria Santos - Ressonância Magnética</span></div>
                        <div class="info-item"><span>25/09/2025</span><span>João Silva - Hemograma</span></div>
                    </div>
                `
    },
    'gerenciarPacientes': {
        title: 'Gerenciar Pacientes',
        body: `
            <div class="info-section">
                <h4>Cadastro de Paciente</h4>
                <div class="form-group">
                    <label>Nome Completo</label>
                    <input type="text" placeholder="Nome do paciente">
                </div>
                <div class="form-group">
                    <label>CPF</label>
                    <input type="text" placeholder="000.000.000-00">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="exemplo@email.com">
                </div>
                <div class="form-group">
                    <label>Telefone</label>
                    <input type="tel" placeholder="(00) 00000-0000">
                </div>
                <button class="btn-secondary" style="width:100%;">Cadastrar Paciente</button>
            </div>
            <div class="info-section">
                <h4>Pacientes Cadastrados</h4>
                <table>
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Email</th>
                        <th>Ações</th>
                    </tr>
                    <tr>
                        <td>João Silva</td>
                        <td>123.456.789-00</td>
                        <td>joao@email.com</td>
                        <td><button class="btn-secondary">Editar</button></td>
                    </tr>
                    <tr>
                        <td>Maria Santos</td>
                        <td>987.654.321-00</td>
                        <td>maria@email.com</td>
                        <td><button class="btn-secondary">Editar</button></td>
                    </tr>
                </table>
            </div>
        `
    },

    'gerenciarProfissionais': {
        title: 'Gerenciar Profissionais de Saúde',
        body: `
            <div class="info-section">
                <h4>Cadastro de Profissional</h4>
                <div class="form-group">
                    <label>Nome Completo</label>
                    <input type="text" placeholder="Nome do profissional">
                </div>
                <div class="form-group">
                    <label>Especialidade</label>
                    <input type="text" placeholder="Ex: Cardiologia, Pediatria...">
                </div>
                <div class="form-group">
                    <label>CRM</label>
                    <input type="text" placeholder="Número do CRM">
                </div>
                <button class="btn-secondary" style="width:100%;">Cadastrar Profissional</button>
            </div>
            <div class="info-section">
                <h4>Profissionais Ativos</h4>
                <table>
                    <tr>
                        <th>Nome</th>
                        <th>Especialidade</th>
                        <th>CRM</th>
                        <th>Ações</th>
                    </tr>
                    <tr>
                        <td>Dr. Pedro Santos</td>
                        <td>Cardiologia</td>
                        <td>12345-GO</td>
                        <td><button class="btn-secondary">Editar</button></td>
                    </tr>
                    <tr>
                        <td>Dra. Ana Costa</td>
                        <td>Dermatologia</td>
                        <td>67890-SP</td>
                        <td><button class="btn-secondary">Editar</button></td>
                    </tr>
                </table>
            </div>
        `
    },

    'internacoes': {
        title: 'Controle de Leitos e Internações',
        body: `
            <div class="info-section">
                <h4>Mapa de Leitos</h4>
                <table>
                    <tr>
                        <th>Leito</th>
                        <th>Status</th>
                        <th>Paciente</th>
                        <th>Ações</th>
                    </tr>
                    <tr>
                        <td>101-A</td>
                        <td><span class="status-badge status-ocupado">Ocupado</span></td>
                        <td>João Silva</td>
                        <td><button class="btn-secondary">Liberar</button></td>
                    </tr>
                    <tr>
                        <td>102-B</td>
                        <td><span class="status-badge status-livre">Livre</span></td>
                        <td>-</td>
                        <td><button class="btn-secondary">Ocupar</button></td>
                    </tr>
                </table>
            </div>
            <div class="info-section">
                <h4>Registrar Nova Internação</h4>
                <div class="form-group">
                    <label>Paciente</label>
                    <input type="text" placeholder="Nome ou CPF do paciente">
                </div>
                <div class="form-group">
                    <label>Leito</label>
                    <input type="text" placeholder="Ex: 103-C">
                </div>
                <div class="form-group">
                    <label>Motivo da Internação</label>
                    <textarea placeholder="Descrição breve do motivo..."></textarea>
                </div>
                <button class="btn-secondary" style="width:100%;">Registrar</button>
            </div>
        `
    },

    'relatorios': {
        title: 'Relatórios Gerenciais',
        body: `
            <div class="info-section">
                <h4>Gerar Relatórios</h4>
                <div class="form-group">
                    <label>Tipo de Relatório</label>
                    <select>
                        <option>Atendimentos por Período</option>
                        <option>Internações Ativas</option>
                        <option>Financeiro (Mensal)</option>
                        <option>Profissionais Ativos</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Período</label>
                    <input type="month">
                </div>
                <button class="btn-secondary" style="width:100%;">Gerar Relatório</button>
            </div>
            <div class="info-section">
                <h4>Relatórios Recentes</h4>
                <div class="info-item"><span>Setembro/2025</span><span>Financeiro Mensal</span></div>
                <div class="info-item"><span>Agosto/2025</span><span>Atendimentos por Especialidade</span></div>
                <div class="info-item"><span>Julho/2025</span><span>Relatório de Internações</span></div>
            </div>
        `
    },

    'suprimentos': {
        title: 'Gestão de Suprimentos e Estoque',
        body: `
            <div class="info-section">
                <h4>Controle de Estoque</h4>
                <table>
                    <tr>
                        <th>Item</th>
                        <th>Quantidade</th>
                        <th>Validade</th>
                        <th>Ação</th>
                    </tr>
                    <tr>
                        <td>Luvas Cirúrgicas</td>
                        <td>150 unidades</td>
                        <td>12/2026</td>
                        <td><button class="btn-secondary">Atualizar</button></td>
                    </tr>
                    <tr>
                        <td>Soro Fisiológico 0,9%</td>
                        <td>80 frascos</td>
                        <td>05/2026</td>
                        <td><button class="btn-secondary">Atualizar</button></td>
                    </tr>
                </table>
            </div>
            <div class="info-section">
                <h4>Adicionar Novo Item</h4>
                <div class="form-group">
                    <label>Nome do Item</label>
                    <input type="text" placeholder="Ex: Máscara N95">
                </div>
                <div class="form-group">
                    <label>Quantidade</label>
                    <input type="number" placeholder="Ex: 200">
                </div>
                <div class="form-group">
                    <label>Data de Validade</label>
                    <input type="month">
                </div>
                <button class="btn-secondary" style="width:100%;">Adicionar ao Estoque</button>
            </div>
        `
    },

    'auditoria': {
        title: 'Auditoria e Segurança',
        body: `
            <div class="info-section">
                <h4>Logs de Acesso</h4>
                <table>
                    <tr>
                        <th>Data/Hora</th>
                        <th>Usuário</th>
                        <th>Ação</th>
                        <th>Status</th>
                    </tr>
                    <tr>
                        <td>29/09/2025 - 14:35</td>
                        <td>admin@vidaplus.com</td>
                        <td>Login</td>
                        <td><span class="status-badge status-confirmado">Sucesso</span></td>
                    </tr>
                    <tr>
                        <td>29/09/2025 - 12:10</td>
                        <td>dr.pedro@vidaplus.com</td>
                        <td>Consulta prontuário</td>
                        <td><span class="status-badge status-confirmado">Permitido</span></td>
                    </tr>
                    <tr>
                        <td>28/09/2025 - 22:30</td>
                        <td>usuário desconhecido</td>
                        <td>Tentativa de login</td>
                        <td><span class="status-badge status-agendado">Falha</span></td>
                    </tr>
                </table>
            </div>
            <div class="info-section">
                <h4>Configurações de Segurança</h4>
                <div class="form-group">
                    <label>Tempo máximo de sessão (minutos)</label>
                    <input type="number" value="30">
                </div>
                <div class="form-group">
                    <label>Política de senha</label>
                    <select>
                        <option>Forte (mín. 12 caracteres, letras, números e símbolos)</option>
                        <option>Média (mín. 8 caracteres, letras e números)</option>
                    </select>
                </div>
                <button class="btn-secondary" style="width:100%;">Salvar Configurações</button>
            </div>
        `
    }
};

function openModal(key) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');

    title.innerHTML = modalContents[key].title;
    body.innerHTML = modalContents[key].body;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function logout() {
    document.querySelectorAll('.dashboard').forEach(d => d.classList.remove('active'));
    document.getElementById('loginSection').style.display = 'flex';
}

document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById(`dashboard${capitalize(currentUserType)}`).classList.add('active');
});

document.querySelectorAll('.user-type-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.user-type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentUserType = this.dataset.type;
    });
});

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// === TELA DE CADASTRO ===
document.addEventListener("DOMContentLoaded", function () {
    const formCadastro = document.getElementById("formCadastro");

    if (formCadastro) {
        formCadastro.addEventListener("submit", function (e) {
            e.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const senha = document.getElementById("senha").value;
            const confirmar = document.getElementById("confirmarSenha").value;
            const tipoUsuario = document.getElementById("tipoUsuario").value;

            if (senha !== confirmar) {
                alert("As senhas não coincidem!");
                return;
            }

            if (!tipoUsuario) {
                alert("Selecione o tipo de usuário.");
                return;
            }

            // Simulação de cadastro (sem backend)
            const novoUsuario = {
                nome,
                email,
                senha,
                tipo: tipoUsuario
            };

            console.log("Usuário cadastrado:", novoUsuario);

            alert("Cadastro realizado com sucesso!");
            window.location.href = "index.html";
        });
    }
});