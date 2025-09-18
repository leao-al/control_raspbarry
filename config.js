// Configurações da aplicação
const CONFIG = {
    // URLs padrão para diferentes ambientes
    urls: {
        // Desenvolvimento local
        local: 'http://localhost:8000',
        
        // Raspberry Pi na rede local (HTTP)
        raspberry_http: 'http://192.168.1.100:8080',
        
        // Raspberry Pi na rede local (HTTPS) - se configurado
        raspberry_https: 'https://192.168.1.100:8080',
        
        // Raspberry Pi com domínio personalizado
        raspberry_domain: 'https://seu-dominio.com',
        
        // Para GitHub Pages - use o IP público do seu Raspberry Pi
        github_pages: 'http://SEU_IP_PUBLICO:8080'
    },
    
    // Configurações de timeout
    timeout: 5000, // 5 segundos
    
    // Configurações de retry
    maxRetries: 3,
    retryDelay: 1000, // 1 segundo
    
    // Configurações de debug
    debug: true,
    
    // Configurações de CORS
    cors: {
        enabled: true,
        credentials: false
    }
};

// Função para detectar ambiente automaticamente
function detectEnvironment() {
    const hostname = window.location.hostname;
    
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return 'local';
    } else if (hostname.includes('github.io')) {
        return 'github_pages';
    } else if (hostname.includes('192.168') || hostname.includes('10.0')) {
        return 'raspberry_http';
    } else {
        return 'raspberry_domain';
    }
}

// Função para obter URL baseada no ambiente
function getBaseUrl() {
    const environment = detectEnvironment();
    return CONFIG.urls[environment] || CONFIG.urls.local;
}

// Exportar configurações
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, detectEnvironment, getBaseUrl };
}
