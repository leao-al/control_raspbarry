# Opções de Hospedagem para Controle IoT

Este documento explica as diferentes formas de hospedar a aplicação de controle IoT e suas limitações.

## 🌐 **GitHub Pages (Demonstração Visual)**

### ✅ **Vantagens:**
- Gratuito e fácil de configurar
- Interface visual funciona perfeitamente
- Acesso público para demonstração
- Integração com Git

### ❌ **Limitações:**
- **NÃO permite controle real de dispositivos**
- Restrições de CORS bloqueiam requisições
- Apenas arquivos estáticos (HTML, CSS, JS)
- Sem backend/servidor

### 🚀 **Como configurar:**
1. Fazer push para repositório GitHub
2. Settings > Pages > Deploy from branch
3. Escolher branch "main" e pasta "/ (root)"
4. Acessar via `https://seu-usuario.github.io/projeto_ic_comunic`

## 🔧 **Raspberry Pi (Funcionamento Real)**

### ✅ **Vantagens:**
- Controle real de dispositivos GPIO
- Sem limitações de CORS
- Acesso local na rede
- Custo zero (hardware existente)

### ❌ **Limitações:**
- Acesso apenas na rede local
- Requer configuração de rede
- IP pode mudar

### 🚀 **Como configurar:**

#### **Opção 1: Servidor Python + Nginx**
```bash
# Instalar Nginx
sudo apt install nginx

# Copiar arquivos
sudo cp index.html styles.css script.js /var/www/html/

# Executar servidor Python
python3 server.py

# Acessar via IP do Raspberry Pi
http://192.168.1.100
```

#### **Opção 2: Apenas Python (Porta 8080)**
```bash
# Executar servidor Python
python3 server.py

# Acessar via IP do Raspberry Pi
http://192.168.1.100:8080
```

## ☁️ **Serviços de Hospedagem (Híbrido)**

### **Netlify (Recomendado)**

#### **Vantagens:**
- Gratuito para projetos pessoais
- Suporte a proxy/redirects
- Deploy automático via Git
- HTTPS automático

#### **Configuração:**
1. Criar arquivo `netlify.toml`:
```toml
[[redirects]]
  from = "/api/*"
  to = "http://SEU-RASPBERRY-PI:8080/api/:splat"
  status = 200
  force = true
```

2. Deploy no Netlify
3. Configurar DNS/domínio personalizado

### **Vercel**

#### **Vantagens:**
- Excelente performance
- Deploy automático
- Suporte a serverless functions

#### **Configuração:**
1. Criar arquivo `vercel.json`:
```json
{
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "http://SEU-RASPBERRY-PI:8080/api/$1"
    }
  ]
}
```

## 🏠 **Servidor Local (Desenvolvimento)**

### **Para testes locais:**
```bash
# Terminal 1: Servidor Python
python3 server.py

# Terminal 2: Servidor Web
python -m http.server 8000

# Acessar: http://localhost:8000
```

## 🔒 **Configurações de Segurança**

### **Para acesso externo:**

#### **1. Configurar port forwarding no roteador:**
- Porta 80 → IP do Raspberry Pi
- Porta 8080 → IP do Raspberry Pi

#### **2. Usar serviço de túnel:**
```bash
# Instalar ngrok
pip install pyngrok

# Criar túnel
ngrok http 8080
```

#### **3. Configurar HTTPS:**
```bash
# Instalar certbot
sudo apt install certbot

# Gerar certificado
sudo certbot --nginx -d seu-dominio.com
```

## 📊 **Comparação de Opções**

| Opção | Custo | Funcionamento | Acesso | Configuração |
|-------|-------|---------------|--------|--------------|
| GitHub Pages | Gratuito | ❌ Apenas visual | Público | Fácil |
| Raspberry Pi | Gratuito | ✅ Completo | Local | Média |
| Netlify | Gratuito | ✅ Com proxy | Público | Média |
| Vercel | Gratuito | ✅ Com proxy | Público | Média |
| Servidor Local | Gratuito | ✅ Completo | Local | Fácil |

## 🎯 **Recomendações por Uso**

### **Para demonstração/apresentação:**
- **GitHub Pages** - Mostra a interface visual

### **Para uso pessoal/familiar:**
- **Raspberry Pi** - Controle real na rede local

### **Para projeto público:**
- **Netlify + Raspberry Pi** - Interface pública + controle real

### **Para desenvolvimento:**
- **Servidor local** - Testes rápidos

## 🚀 **Próximos Passos**

1. **Escolher opção de hospedagem**
2. **Configurar Raspberry Pi** (se necessário)
3. **Testar funcionamento**
4. **Configurar domínio personalizado** (opcional)
5. **Implementar autenticação** (para produção)

## 📞 **Suporte**

Se precisar de ajuda com alguma opção específica, consulte:
- Documentação do serviço escolhido
- Logs do servidor Python
- Configurações de rede
- Arquivo `RASPBERRY_PI_SETUP.md` para detalhes técnicos
