# GitHub Pages + Raspberry Pi - Configuração Completa

Este guia explica como fazer funcionar a página web no GitHub Pages com o servidor no Raspberry Pi.

## 🎯 **Arquitetura da Solução**

```
GitHub Pages (Interface)  ←→  Raspberry Pi (Controle)
https://usuario.github.io      http://IP_PUBLICO:8080
```

## ⚠️ **Pré-requisitos**

1. **Raspberry Pi com IP público** (ou configurar port forwarding)
2. **Servidor Python rodando** no Raspberry Pi
3. **CORS configurado** no servidor Python

## 🔧 **Passo 1: Configurar Raspberry Pi**

### **1.1 Instalar dependências**
```bash
pip3 install flask flask-cors RPi.GPIO
```

### **1.2 Configurar CORS no servidor**
O arquivo `server.py` já está configurado com CORS para GitHub Pages.

### **1.3 Executar servidor**
```bash
python3 server.py
```

### **1.4 Configurar port forwarding (se necessário)**
No seu roteador, redirecione:
- Porta 8080 → IP do Raspberry Pi

## 🌐 **Passo 2: Configurar GitHub Pages**

### **2.1 Fazer push do código**
```bash
git add .
git commit -m "Adicionar controle IoT"
git push origin main
```

### **2.2 Ativar GitHub Pages**
1. Vá para Settings > Pages
2. Selecione "Deploy from a branch"
3. Escolha branch "main" e pasta "/ (root)"
4. Clique em "Save"

### **2.3 Configurar URL do Raspberry Pi**
No arquivo `script.js`, substitua `SEU_IP_PUBLICO` pelo IP público do seu Raspberry Pi:

```javascript
// Linha 15 do script.js
return 'http://SEU_IP_PUBLICO:8080';
```

## 🔍 **Passo 3: Testar Funcionamento**

### **3.1 Teste local**
```bash
# Terminal 1: Servidor Python
python3 server.py

# Terminal 2: Servidor Web
python -m http.server 8000

# Acessar: http://localhost:8000
```

### **3.2 Teste no GitHub Pages**
1. Acesse: `https://seu-usuario.github.io/projeto_ic_comunic`
2. Configure a URL do Raspberry Pi
3. Teste os botões de ligar/desligar

## 🚨 **Solução de Problemas**

### **Problema: CORS Error**
```
Access to fetch at 'http://...' from origin 'https://...' has been blocked by CORS policy
```

**Solução:**
1. Verificar se o servidor Python está rodando
2. Verificar se o CORS está configurado corretamente
3. Verificar se o IP está correto

### **Problema: Connection Refused**
```
Failed to fetch
```

**Solução:**
1. Verificar se o Raspberry Pi está acessível
2. Verificar se a porta 8080 está aberta
3. Verificar se o port forwarding está configurado

### **Problema: Timeout**
```
Request timeout
```

**Solução:**
1. Verificar conectividade de rede
2. Aumentar timeout no JavaScript
3. Verificar se o Raspberry Pi está respondendo

## 🔒 **Configurações de Segurança**

### **Para produção, considere:**

1. **HTTPS no Raspberry Pi:**
```bash
# Instalar certificado SSL
sudo apt install certbot
sudo certbot certonly --standalone -d seu-dominio.com
```

2. **Autenticação:**
```python
# Adicionar ao server.py
from flask_httpauth import HTTPBasicAuth
auth = HTTPBasicAuth()

@auth.verify_password
def verify_password(username, password):
    return username == 'admin' and password == 'senha123'

@app.route('/api/device', methods=['POST'])
@auth.login_required
def control_device():
    # ... código existente
```

3. **Firewall:**
```bash
# Configurar UFW
sudo ufw allow 8080
sudo ufw enable
```

## 📱 **Teste em Dispositivos Móveis**

1. **Acesse no celular:** `https://seu-usuario.github.io/projeto_ic_comunic`
2. **Configure a URL** do Raspberry Pi
3. **Teste os botões** de ligar/desligar

## 🔄 **Atualizações Automáticas**

### **Para atualizar a página:**
```bash
git add .
git commit -m "Atualização"
git push origin main
# GitHub Pages atualiza automaticamente
```

### **Para atualizar o servidor:**
```bash
# No Raspberry Pi
git pull origin main
sudo systemctl restart iot-control.service
```

## 📊 **Monitoramento**

### **Logs do servidor:**
```bash
# Ver logs em tempo real
sudo journalctl -u iot-control.service -f

# Ver logs do Python
tail -f /var/log/syslog | grep iot-control
```

### **Status da aplicação:**
```bash
# Verificar se está rodando
ps aux | grep python

# Verificar porta
netstat -tlnp | grep 8080
```

## 🎯 **Resultado Final**

Com essa configuração, você terá:

✅ **Interface pública** no GitHub Pages  
✅ **Controle real** de dispositivos no Raspberry Pi  
✅ **Acesso de qualquer lugar** (com internet)  
✅ **Funcionamento em mobile** e desktop  
✅ **Atualizações automáticas** via Git  

## 📞 **Suporte**

Se encontrar problemas:

1. **Verificar logs** do servidor Python
2. **Testar conectividade** com `ping` e `curl`
3. **Verificar configurações** de CORS e firewall
4. **Consultar documentação** do Flask-CORS
5. **Abrir issue** no GitHub

## 🚀 **Próximos Passos**

1. **Configurar domínio personalizado** (opcional)
2. **Implementar autenticação** (recomendado)
3. **Adicionar mais dispositivos** (expansível)
4. **Configurar notificações** (email/SMS)
5. **Implementar agendamento** (comandos automáticos)
