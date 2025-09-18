# Guia de Deploy - GitHub + Raspberry Pi

Este guia explica exatamente o que enviar para o GitHub e o que baixar no Raspberry Pi.

## 📤 **PASSO 1: Enviar TUDO para o GitHub**

### **Arquivos para o GitHub Pages:**
```
projeto_ic_comunic/
├── index.html              ✅ Página principal
├── styles.css              ✅ Estilos CSS
├── script.js               ✅ Lógica JavaScript
├── config.js               ✅ Configurações
├── README.md               ✅ Documentação principal
├── HOSPEDAGEM.md           ✅ Guia de hospedagem
├── GITHUB_PAGES_RASPBERRY.md ✅ Guia específico
├── .gitignore              ✅ Configuração Git
├── deploy_raspberry.sh     ✅ Script Linux
├── deploy_raspberry.bat    ✅ Script Windows
└── DEPLOY_GUIDE.md         ✅ Este guia
```

### **Comandos para enviar:**
```bash
# Inicializar repositório (se for novo)
git init
git remote add origin https://github.com/SEU_USUARIO/projeto_ic_comunic.git

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Projeto de controle IoT completo"

# Enviar para GitHub
git push -u origin main
```

## 📥 **PASSO 2: Baixar APENAS o necessário no Raspberry Pi**

### **Arquivos necessários no Raspberry Pi:**
```
projeto_ic_comunic/
├── server.py               ✅ Servidor Python
├── requirements.txt        ✅ Dependências
└── RASPBERRY_PI_SETUP.md  ✅ Guia de configuração
```

### **Opção 1: Usar script automático (Recomendado)**
```bash
# No Raspberry Pi, executar:
wget https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/deploy_raspberry.sh
chmod +x deploy_raspberry.sh
./deploy_raspberry.sh
```

### **Opção 2: Download manual**
```bash
# Criar diretório
mkdir ~/projeto_ic_comunic
cd ~/projeto_ic_comunic

# Baixar arquivos necessários
wget https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/server.py
wget https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/requirements.txt
wget https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/RASPBERRY_PI_SETUP.md

# Instalar dependências
pip3 install -r requirements.txt
```

### **Opção 3: Clone completo + limpeza**
```bash
# Clonar repositório completo
git clone https://github.com/SEU_USUARIO/projeto_ic_comunic.git
cd projeto_ic_comunic

# Remover arquivos desnecessários
rm index.html styles.css script.js config.js
rm README.md HOSPEDAGEM.md GITHUB_PAGES_RASPBERRY.md
rm deploy_raspberry.sh deploy_raspberry.bat DEPLOY_GUIDE.md
rm .gitignore

# Instalar dependências
pip3 install -r requirements.txt
```

## 🔧 **PASSO 3: Configurar e executar**

### **No Raspberry Pi:**
```bash
# Executar servidor
python3 server.py

# Ou executar em background
nohup python3 server.py > server.log 2>&1 &
```

### **Configurar como serviço (opcional):**
```bash
# Copiar arquivo de serviço
sudo cp /home/pi/projeto_ic_comunic/iot-control.service /etc/systemd/system/

# Ativar serviço
sudo systemctl daemon-reload
sudo systemctl enable iot-control.service
sudo systemctl start iot-control.service
```

## 🌐 **PASSO 4: Ativar GitHub Pages**

1. **Ir para Settings > Pages**
2. **Selecionar "Deploy from a branch"**
3. **Escolher branch "main" e pasta "/ (root)"**
4. **Clicar em "Save"**
5. **Acessar:** `https://SEU_USUARIO.github.io/projeto_ic_comunic`

## ⚙️ **PASSO 5: Configurar URL do Raspberry Pi**

### **No arquivo `script.js`, substituir:**
```javascript
// Linha 15
return 'http://SEU_IP_PUBLICO:8080';
```

### **Pelo IP real do seu Raspberry Pi:**
```javascript
// Exemplo
return 'http://192.168.1.100:8080';
```

## 🔍 **PASSO 6: Testar funcionamento**

### **Teste local:**
```bash
# No seu computador
python -m http.server 8000
# Acessar: http://localhost:8000
```

### **Teste no GitHub Pages:**
1. Acessar: `https://SEU_USUARIO.github.io/projeto_ic_comunic`
2. Configurar URL do Raspberry Pi
3. Testar botões de ligar/desligar

## 📊 **Resumo dos Arquivos**

| Arquivo | GitHub | Raspberry Pi | Função |
|---------|--------|--------------|--------|
| `index.html` | ✅ | ❌ | Interface web |
| `styles.css` | ✅ | ❌ | Estilos CSS |
| `script.js` | ✅ | ❌ | Lógica JavaScript |
| `config.js` | ✅ | ❌ | Configurações |
| `server.py` | ✅ | ✅ | Servidor Python |
| `requirements.txt` | ✅ | ✅ | Dependências |
| `README.md` | ✅ | ❌ | Documentação |
| `RASPBERRY_PI_SETUP.md` | ✅ | ✅ | Guia Raspberry Pi |

## 🚨 **Solução de Problemas**

### **Problema: Arquivo não encontrado no GitHub**
```bash
# Verificar se o arquivo foi enviado
git status
git ls-files
```

### **Problema: Erro 404 no Raspberry Pi**
```bash
# Verificar se o arquivo existe
ls -la ~/projeto_ic_comunic/

# Verificar permissões
chmod +x server.py
```

### **Problema: Dependências não instaladas**
```bash
# Instalar manualmente
pip3 install flask flask-cors RPi.GPIO
```

## 🎯 **Resultado Final**

Com essa configuração, você terá:

✅ **GitHub Pages** com interface pública  
✅ **Raspberry Pi** com servidor otimizado  
✅ **Comunicação** entre os dois funcionando  
✅ **Controle real** de dispositivos  
✅ **Acesso de qualquer lugar**  

## 📞 **Suporte**

Se encontrar problemas:

1. **Verificar logs** do servidor Python
2. **Testar conectividade** com `ping` e `curl`
3. **Verificar configurações** de CORS
4. **Consultar documentação** específica
5. **Abrir issue** no GitHub
