class DeviceController {
    constructor() {
        // Detectar ambiente e configurar URL automaticamente
        this.piUrl = this.detectPiUrl();
        this.isConnected = false;
        this.init();
    }

    detectPiUrl() {
        const hostname = window.location.hostname;
        
        // Se estiver no GitHub Pages, usar IP público do Raspberry Pi
        if (hostname.includes('github.io')) {
            // SUBSTITUA pelo IP público do seu Raspberry Pi
            return 'http://SEU_IP_PUBLICO:8080';
        }
        
        // Se estiver em desenvolvimento local
        if (hostname === 'localhost' || hostname === '127.0.0.1') {
            return 'http://localhost:8000';
        }
        
        // Se estiver na rede local
        if (hostname.includes('192.168') || hostname.includes('10.0')) {
            return `http://${hostname}:8080`;
        }
        
        // Padrão
        return 'http://192.168.1.100:8080';
    }

    init() {
        this.bindEvents();
        this.updateStatus();
        this.addLog('Sistema inicializado', 'info');
    }

    bindEvents() {
        // Botões de controle
        document.getElementById('ligarBtn').addEventListener('click', () => this.turnOn());
        document.getElementById('desligarBtn').addEventListener('click', () => this.turnOff());
        
        // Botão de limpar log
        document.getElementById('clearLogBtn').addEventListener('click', () => this.clearLog());
        
        // Input de URL
        document.getElementById('piUrl').addEventListener('change', (e) => {
            this.piUrl = e.target.value;
            this.addLog(`URL atualizada: ${this.piUrl}`, 'info');
        });
    }

    async turnOn() {
        await this.sendCommand('ligar');
    }

    async turnOff() {
        await this.sendCommand('desligar');
    }

    async sendCommand(command) {
        const ligarBtn = document.getElementById('ligarBtn');
        const desligarBtn = document.getElementById('desligarBtn');
        
        // Desabilitar botões durante a requisição
        ligarBtn.disabled = true;
        desligarBtn.disabled = true;
        
        // Adicionar classe de loading
        if (command === 'ligar') {
            ligarBtn.classList.add('loading');
        } else {
            desligarBtn.classList.add('loading');
        }

        try {
            this.addLog(`Enviando comando: ${command}`, 'info');
            
            const response = await fetch(`${this.piUrl}/api/device`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: command,
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                const data = await response.json();
                this.addLog(`Comando ${command} executado com sucesso`, 'success');
                this.updateConnectionStatus(true);
                
                // Atualizar indicador visual
                if (command === 'ligar') {
                    this.updateStatusLed(true);
                } else {
                    this.updateStatusLed(false);
                }
            } else {
                throw new Error(`Erro HTTP: ${response.status}`);
            }
        } catch (error) {
            this.addLog(`Erro ao executar comando ${command}: ${error.message}`, 'error');
            this.updateConnectionStatus(false);
            this.updateStatusLed(false);
        } finally {
            // Reabilitar botões
            ligarBtn.disabled = false;
            desligarBtn.disabled = false;
            ligarBtn.classList.remove('loading');
            desligarBtn.classList.remove('loading');
        }
    }

    updateConnectionStatus(connected) {
        this.isConnected = connected;
        const statusLed = document.getElementById('statusLed');
        const statusText = document.getElementById('statusText');
        
        if (connected) {
            statusLed.classList.add('connected');
            statusLed.classList.remove('error');
            statusText.textContent = 'Conectado';
        } else {
            statusLed.classList.remove('connected');
            statusLed.classList.add('error');
            statusText.textContent = 'Desconectado';
        }
    }

    updateStatusLed(isOn) {
        const statusLed = document.getElementById('statusLed');
        if (isOn) {
            statusLed.style.backgroundColor = '#4CAF50';
            statusLed.style.boxShadow = '0 0 15px rgba(76, 175, 80, 0.5)';
        } else {
            statusLed.style.backgroundColor = '#f44336';
            statusLed.style.boxShadow = '0 0 15px rgba(244, 67, 54, 0.5)';
        }
    }

    addLog(message, type = 'info') {
        const logArea = document.getElementById('logArea');
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry log-${type}`;
        
        logEntry.innerHTML = `
            <span class="log-time">[${timestamp}]</span>
            <span class="log-message">${message}</span>
        `;
        
        logArea.appendChild(logEntry);
        logArea.scrollTop = logArea.scrollHeight;
    }

    clearLog() {
        document.getElementById('logArea').innerHTML = '';
        this.addLog('Log limpo', 'info');
    }

    updateStatus() {
        // Verificar status inicial da conexão
        this.checkConnection();
    }

    async checkConnection() {
        try {
            const response = await fetch(`${this.piUrl}/api/status`, {
                method: 'GET',
                timeout: 5000
            });
            
            if (response.ok) {
                this.updateConnectionStatus(true);
                this.addLog('Conexão com Raspberry Pi estabelecida', 'success');
            } else {
                this.updateConnectionStatus(false);
                this.addLog('Falha na conexão com Raspberry Pi', 'error');
            }
        } catch (error) {
            this.updateConnectionStatus(false);
            this.addLog('Raspberry Pi não encontrado', 'error');
        }
    }
}

// Função para simular resposta do servidor (para testes)
function simulateServerResponse() {
    // Esta função pode ser removida quando o servidor real estiver funcionando
    console.log('Simulando resposta do servidor...');
}

// Inicializar o controlador quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new DeviceController();
});

// Adicionar suporte para teclas de atalho
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                document.getElementById('ligarBtn').click();
                break;
            case '2':
                e.preventDefault();
                document.getElementById('desligarBtn').click();
                break;
        }
    }
});

// Adicionar informações sobre atalhos
document.addEventListener('DOMContentLoaded', () => {
    const controller = new DeviceController();
    controller.addLog('Atalhos: Ctrl+1 (Ligar), Ctrl+2 (Desligar)', 'info');
});

