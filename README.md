# Controle de Dispositivos IoT - Raspberry Pi

Uma aplicação web responsiva para controlar dispositivos conectados ao Raspberry Pi via interface web.

## 🚀 Funcionalidades

- **Interface Responsiva**: Funciona perfeitamente em desktop e dispositivos móveis
- **Controle Remoto**: Botões para ligar e desligar dispositivos
- **Indicador de Status**: LED visual mostrando o estado da conexão
- **Log de Atividades**: Histórico de comandos enviados
- **Configuração Flexível**: URL do Raspberry Pi configurável
- **Atalhos de Teclado**: Ctrl+1 (Ligar), Ctrl+2 (Desligar)

## 📱 Demonstração

Acesse a versão online: [GitHub Pages](https://seu-usuario.github.io/projeto_ic_comunic)

## 🛠️ Instalação

1. Clone este repositório:
```bash
git clone https://github.com/seu-usuario/projeto_ic_comunic.git
cd projeto_ic_comunic
```

2. Abra o arquivo `index.html` em seu navegador ou configure um servidor web local.

## 🔧 Configuração do Raspberry Pi

### Dependências Python

Instale as dependências necessárias no Raspberry Pi:

```bash
pip install flask flask-cors RPi.GPIO
```

### Código do Servidor (server.py)

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import RPi.GPIO as GPIO
import time

app = Flask(__name__)
CORS(app)

# Configuração do GPIO
GPIO.setmode(GPIO.BCM)
LED_PIN = 18  # Pino GPIO 18 (ajuste conforme necessário)
GPIO.setup(LED_PIN, GPIO.OUT)

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        'status': 'online',
        'device_state': GPIO.input(LED_PIN)
    })

@app.route('/api/device', methods=['POST'])
def control_device():
    data = request.get_json()
    action = data.get('action')
    
    if action == 'ligar':
        GPIO.output(LED_PIN, GPIO.HIGH)
        return jsonify({'status': 'success', 'message': 'Dispositivo ligado'})
    elif action == 'desligar':
        GPIO.output(LED_PIN, GPIO.LOW)
        return jsonify({'status': 'success', 'message': 'Dispositivo desligado'})
    else:
        return jsonify({'status': 'error', 'message': 'Ação inválida'}), 400

if __name__ == '__main__':
    try:
        app.run(host='0.0.0.0', port=8080, debug=True)
    finally:
        GPIO.cleanup()
```

### Executar o Servidor

```bash
python server.py
```

## 🌐 Deploy no GitHub Pages

### ⚠️ **IMPORTANTE: Limitações do GitHub Pages**

O GitHub Pages é ideal para demonstrar a interface, mas **NÃO permite controle real de dispositivos** devido a:
- Restrições de CORS (Cross-Origin Resource Sharing)
- Políticas de segurança que bloqueiam requisições para outros servidores
- Limitações de rede

### 📱 **Para demonstração visual:**
1. Faça push do código para o repositório GitHub
2. Vá para Settings > Pages
3. Selecione "Deploy from a branch"
4. Escolha a branch "main" e pasta "/ (root)"
5. Clique em "Save"

### 🔧 **Para funcionamento real:**
- **Opção 1:** Hospedar no próprio Raspberry Pi
- **Opção 2:** Usar Netlify/Vercel com configuração de proxy
- **Opção 3:** Servidor local + Raspberry Pi na mesma rede

## 📋 Estrutura do Projeto

```
projeto_ic_comunic/
├── index.html          # Página principal
├── styles.css          # Estilos CSS responsivos
├── script.js           # Lógica JavaScript
├── README.md           # Documentação
└── server.py           # Servidor Python para Raspberry Pi
```

## 🔌 Conexões GPIO

- **Pino 18**: LED ou dispositivo de controle
- **GND**: Terra comum
- **3.3V/5V**: Alimentação (se necessário)

## 🎨 Personalização

### Cores dos Botões
Edite o arquivo `styles.css` para personalizar as cores:

```css
.btn-ligar {
    background: linear-gradient(45deg, #sua-cor-1, #sua-cor-2);
}

.btn-desligar {
    background: linear-gradient(45deg, #sua-cor-1, #sua-cor-2);
}
```

### URL Padrão
Altere a URL padrão no arquivo `script.js`:

```javascript
this.piUrl = 'http://SEU-IP:8080';
```

## 🔒 Segurança

⚠️ **Importante**: Este projeto é para uso em redes locais. Para uso em produção:

1. Implemente autenticação
2. Use HTTPS
3. Configure firewall adequadamente
4. Valide todas as entradas

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móveis (iOS/Android)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🆘 Suporte

Se encontrar problemas:

1. Verifique se o Raspberry Pi está na mesma rede
2. Confirme se o servidor Python está rodando
3. Teste a conectividade com `ping` ou `curl`
4. Verifique os logs no navegador (F12)

## 📞 Contato

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- Email: seu-email@exemplo.com

