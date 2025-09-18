#!/bin/bash
# Script para baixar apenas os arquivos necessários no Raspberry Pi

echo "🚀 Configurando Raspberry Pi para Controle IoT..."

# Criar diretório do projeto
mkdir -p ~/projeto_ic_comunic
cd ~/projeto_ic_comunic

# Baixar apenas os arquivos necessários
echo "📥 Baixando arquivos do servidor..."

# Arquivo principal do servidor
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/server.py

# Dependências Python
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/requirements.txt

# Guia de configuração
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/RASPBERRY_PI_SETUP.md

echo "✅ Arquivos baixados com sucesso!"

# Instalar dependências
echo "📦 Instalando dependências Python..."
pip3 install -r requirements.txt

# Dar permissões de execução
chmod +x server.py

echo "🔧 Configuração concluída!"
echo "Para executar: python3 server.py"
echo "Para parar: Ctrl+C"
