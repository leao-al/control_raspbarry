# Configuração do Raspberry Pi para Controle IoT

Este guia detalha como configurar o Raspberry Pi para receber comandos da página web e controlar dispositivos conectados aos pinos GPIO.

## 📋 Pré-requisitos

- Raspberry Pi 3 ou superior
- Cartão SD com Raspberry Pi OS
- Conexão com a internet
- Dispositivos para controlar (LEDs, relés, etc.)

## 🔧 Instalação das Dependências

### 1. Atualizar o sistema

```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Instalar Python e pip

```bash
sudo apt install python3 python3-pip -y
```

### 3. Instalar bibliotecas Python

```bash
pip3 install flask flask-cors RPi.GPIO
```

Ou usando o arquivo requirements.txt:

```bash
pip3 install -r requirements.txt
```

## 🔌 Configuração dos Pinos GPIO

### Pinagem Recomendada

| Dispositivo | Pino GPIO | Função |
|-------------|-----------|---------|
| LED Principal | 18 | Controle de LED |
| Relé | 23 | Controle de relé |
| GND | 6, 9, 14, 20, 25 | Terra comum |
| 3.3V | 1, 17 | Alimentação |

### Esquema de Conexão

```
Raspberry Pi GPIO    Dispositivo
     Pin 18    ----->  LED (+)
     Pin 23    ----->  Relé (IN)
     Pin 6     ----->  GND (LED -)
     Pin 9     ----->  GND (Relé -)
```

## 🚀 Executando o Servidor

### 1. Copiar arquivos para o Raspberry Pi

```bash
# Via SCP (do seu computador)
scp server.py pi@192.168.1.100:/home/pi/
scp requirements.txt pi@192.168.1.100:/home/pi/

# Ou via Git
git clone https://github.com/seu-usuario/projeto_ic_comunic.git
cd projeto_ic_comunic
```

### 2. Executar o servidor

```bash
python3 server.py
```

### 3. Verificar se está funcionando

```bash
# Testar localmente
curl http://localhost:8080/api/status

# Testar de outro dispositivo na rede
curl http://192.168.1.100:8080/api/status
```

## 🔧 Configurações Avançadas

### 1. Executar como serviço do sistema

Crie o arquivo `/etc/systemd/system/iot-control.service`:

```ini
[Unit]
Description=IoT Device Control Server
After=network.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/projeto_ic_comunic
ExecStart=/usr/bin/python3 /home/pi/projeto_ic_comunic/server.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Ativar o serviço:

```bash
sudo systemctl daemon-reload
sudo systemctl enable iot-control.service
sudo systemctl start iot-control.service
```

### 2. Configurar firewall

```bash
# Permitir porta 8080
sudo ufw allow 8080

# Verificar status
sudo ufw status
```

### 3. Configurar IP estático

Editar `/etc/dhcpcd.conf`:

```bash
sudo nano /etc/dhcpcd.conf
```

Adicionar:

```
interface eth0
static ip_address=192.168.1.100/24
static routers=192.168.1.1
static domain_name_servers=8.8.8.8 8.8.4.4
```

Reiniciar:

```bash
sudo reboot
```

## 🔍 Solução de Problemas

### Problema: "Permission denied" ao acessar GPIO

**Solução:**
```bash
# Adicionar usuário ao grupo gpio
sudo usermod -a -G gpio pi

# Ou executar com sudo (não recomendado para produção)
sudo python3 server.py
```

### Problema: Servidor não responde

**Verificações:**
1. Verificar se o servidor está rodando:
   ```bash
   ps aux | grep python
   ```

2. Verificar se a porta está aberta:
   ```bash
   netstat -tlnp | grep 8080
   ```

3. Verificar firewall:
   ```bash
   sudo ufw status
   ```

### Problema: CORS errors no navegador

**Solução:** O Flask-CORS já está configurado, mas se persistir:

```python
# No server.py, adicionar:
CORS(app, resources={
    r"/api/*": {
        "origins": ["*"],
        "methods": ["GET", "POST"],
        "allow_headers": ["Content-Type"]
    }
})
```

## 📊 Monitoramento

### 1. Logs do sistema

```bash
# Ver logs do serviço
sudo journalctl -u iot-control.service -f

# Ver logs do servidor
tail -f /var/log/syslog | grep iot-control
```

### 2. Status dos pinos GPIO

```bash
# Instalar ferramenta de GPIO
sudo apt install python3-rpi.gpio

# Verificar status dos pinos
python3 -c "import RPi.GPIO as GPIO; GPIO.setmode(GPIO.BCM); print('LED:', GPIO.input(18)); print('Relé:', GPIO.input(23))"
```

## 🔒 Segurança

### 1. Autenticação básica

Adicionar ao `server.py`:

```python
from functools import wraps
import base64

def check_auth(username, password):
    return username == 'admin' and password == 'senha123'

def authenticate():
    return Response(
        'Could not verify your access level for that URL.\n'
        'You have to login with proper credentials', 401,
        {'WWW-Authenticate': 'Basic realm="Login Required"'})

def requires_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.authorization
        if not auth or not check_auth(auth.username, auth.password):
            return authenticate()
        return f(*args, **kwargs)
    return decorated

# Aplicar aos endpoints
@app.route('/api/device', methods=['POST'])
@requires_auth
def control_device():
    # ... código existente
```

### 2. HTTPS (opcional)

```bash
# Gerar certificado auto-assinado
sudo openssl req -x509 -newkey rsa:4096 -keyout /etc/ssl/private/iot.key -out /etc/ssl/certs/iot.crt -days 365 -nodes

# Modificar server.py para usar HTTPS
app.run(host='0.0.0.0', port=8080, ssl_context=('/etc/ssl/certs/iot.crt', '/etc/ssl/private/iot.key'))
```

## 📱 Testando a Integração

### 1. Teste básico

```bash
# Ligar LED
curl -X POST http://192.168.1.100:8080/api/device \
  -H "Content-Type: application/json" \
  -d '{"action": "ligar", "device": "led"}'

# Desligar LED
curl -X POST http://192.168.1.100:8080/api/device \
  -H "Content-Type: application/json" \
  -d '{"action": "desligar", "device": "led"}'
```

### 2. Teste via navegador

1. Abra a página web no navegador
2. Configure a URL do Raspberry Pi
3. Teste os botões de ligar/desligar
4. Verifique o log de atividades

## 🎯 Próximos Passos

1. **Adicionar mais dispositivos**: Modifique o código para controlar mais pinos GPIO
2. **Interface web no Pi**: Hospedar a página web diretamente no Raspberry Pi
3. **Banco de dados**: Salvar histórico de comandos
4. **Notificações**: Enviar alertas por email/SMS
5. **Agendamento**: Programar comandos automáticos

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs do sistema
2. Teste a conectividade de rede
3. Confirme as conexões físicas
4. Consulte a documentação do RPi.GPIO
5. Abra uma issue no GitHub

