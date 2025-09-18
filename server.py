#!/usr/bin/env python3
"""
Servidor Flask para controle de dispositivos via Raspberry Pi
Controla LEDs e outros dispositivos conectados aos pinos GPIO
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import RPi.GPIO as GPIO
import time
import logging
from datetime import datetime

# Configuração do logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

# Configuração CORS mais específica para GitHub Pages
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "https://*.github.io",  # GitHub Pages
            "http://localhost:8000",  # Desenvolvimento local
            "http://127.0.0.1:8000",  # Desenvolvimento local
            "http://192.168.*.*",  # Rede local
            "http://10.*.*.*"  # Rede local
        ],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

# Configuração dos pinos GPIO
GPIO.setmode(GPIO.BCM)
GPIO.setwarnings(False)

# Pinos utilizados (ajuste conforme sua configuração)
LED_PIN = 18  # Pino GPIO 18 para LED
RELAY_PIN = 23  # Pino GPIO 23 para relé (opcional)

# Configurar pinos como saída
GPIO.setup(LED_PIN, GPIO.OUT)
GPIO.setup(RELAY_PIN, GPIO.OUT)

# Estado inicial dos dispositivos
GPIO.output(LED_PIN, GPIO.LOW)
GPIO.output(RELAY_PIN, GPIO.LOW)

@app.route('/')
def home():
    """Página inicial com informações da API"""
    return jsonify({
        'message': 'Servidor de Controle IoT - Raspberry Pi',
        'version': '1.0.0',
        'endpoints': {
            'status': '/api/status',
            'control': '/api/device',
            'health': '/api/health'
        }
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Verificação de saúde do servidor"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'gpio_status': {
            'led_pin': GPIO.input(LED_PIN),
            'relay_pin': GPIO.input(RELAY_PIN)
        }
    })

@app.route('/api/status', methods=['GET'])
def get_status():
    """Retorna o status atual dos dispositivos"""
    try:
        led_state = GPIO.input(LED_PIN)
        relay_state = GPIO.input(RELAY_PIN)
        
        return jsonify({
            'status': 'online',
            'timestamp': datetime.now().isoformat(),
            'devices': {
                'led': 'on' if led_state else 'off',
                'relay': 'on' if relay_state else 'off'
            },
            'gpio_states': {
                'led_pin': int(led_state),
                'relay_pin': int(relay_state)
            }
        })
    except Exception as e:
        logger.error(f"Erro ao obter status: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

@app.route('/api/device', methods=['POST'])
def control_device():
    """Controla os dispositivos conectados"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'status': 'error',
                'message': 'Dados JSON não fornecidos'
            }), 400
        
        action = data.get('action', '').lower()
        device = data.get('device', 'led').lower()
        
        logger.info(f"Comando recebido: {action} para {device}")
        
        # Selecionar o pino baseado no dispositivo
        if device == 'led':
            pin = LED_PIN
        elif device == 'relay':
            pin = RELAY_PIN
        else:
            return jsonify({
                'status': 'error',
                'message': f'Dispositivo "{device}" não reconhecido'
            }), 400
        
        # Executar ação
        if action == 'ligar' or action == 'on':
            GPIO.output(pin, GPIO.HIGH)
            state = 'ligado'
        elif action == 'desligar' or action == 'off':
            GPIO.output(pin, GPIO.LOW)
            state = 'desligado'
        else:
            return jsonify({
                'status': 'error',
                'message': f'Ação "{action}" não reconhecida. Use "ligar" ou "desligar"'
            }), 400
        
        # Log da ação
        logger.info(f"Dispositivo {device} {state}")
        
        return jsonify({
            'status': 'success',
            'message': f'Dispositivo {device} {state}',
            'device': device,
            'action': action,
            'state': state,
            'timestamp': datetime.now().isoformat(),
            'gpio_state': int(GPIO.input(pin))
        })
        
    except Exception as e:
        logger.error(f"Erro ao controlar dispositivo: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': f'Erro interno: {str(e)}'
        }), 500

@app.route('/api/device/<device>/<action>', methods=['POST'])
def control_device_url(device, action):
    """Controla dispositivos via URL (alternativa)"""
    try:
        device = device.lower()
        action = action.lower()
        
        # Selecionar pino
        if device == 'led':
            pin = LED_PIN
        elif device == 'relay':
            pin = RELAY_PIN
        else:
            return jsonify({
                'status': 'error',
                'message': f'Dispositivo "{device}" não reconhecido'
            }), 400
        
        # Executar ação
        if action in ['ligar', 'on']:
            GPIO.output(pin, GPIO.HIGH)
            state = 'ligado'
        elif action in ['desligar', 'off']:
            GPIO.output(pin, GPIO.LOW)
            state = 'desligado'
        else:
            return jsonify({
                'status': 'error',
                'message': f'Ação "{action}" não reconhecida'
            }), 400
        
        logger.info(f"Dispositivo {device} {state} via URL")
        
        return jsonify({
            'status': 'success',
            'message': f'Dispositivo {device} {state}',
            'device': device,
            'action': action,
            'state': state,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Erro na URL: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

@app.errorhandler(404)
def not_found(error):
    """Handler para rotas não encontradas"""
    return jsonify({
        'status': 'error',
        'message': 'Endpoint não encontrado'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handler para erros internos"""
    return jsonify({
        'status': 'error',
        'message': 'Erro interno do servidor'
    }), 500

def cleanup_gpio():
    """Limpa os pinos GPIO ao encerrar"""
    logger.info("Limpando pinos GPIO...")
    GPIO.cleanup()

if __name__ == '__main__':
    try:
        logger.info("Iniciando servidor de controle IoT...")
        logger.info(f"LED conectado no pino {LED_PIN}")
        logger.info(f"Relé conectado no pino {RELAY_PIN}")
        
        # Executar servidor
        app.run(
            host='0.0.0.0',  # Permite acesso de qualquer IP na rede
            port=8080,       # Porta do servidor
            debug=False,     # Desabilitar debug em produção
            threaded=True    # Suporte a múltiplas requisições
        )
    except KeyboardInterrupt:
        logger.info("Servidor interrompido pelo usuário")
    except Exception as e:
        logger.error(f"Erro fatal: {str(e)}")
    finally:
        cleanup_gpio()

