@echo off
REM Script para Windows - Baixar arquivos no Raspberry Pi
echo 🚀 Configurando Raspberry Pi para Controle IoT...

REM Criar diretório do projeto
mkdir projeto_ic_comunic 2>nul
cd projeto_ic_comunic

echo 📥 Baixando arquivos do servidor...

REM Baixar arquivos necessários
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/server.py
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/requirements.txt
curl -O https://raw.githubusercontent.com/SEU_USUARIO/projeto_ic_comunic/main/RASPBERRY_PI_SETUP.md

echo ✅ Arquivos baixados com sucesso!
echo.
echo Para instalar dependências no Raspberry Pi:
echo pip3 install -r requirements.txt
echo.
echo Para executar o servidor:
echo python3 server.py
echo.
pause
