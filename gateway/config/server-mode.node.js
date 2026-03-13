// config/server-mode.node.js (Node.js后端专用)
// Railway 部署时使用环境变量 PORT

const USE_MOCK_SERVER = true; // 使用模拟服务器模式
const LOCAL_SERVER_URL = 'http://localhost:8080';
const REAL_SERVER_URL = 'http://localhost:8080';

// Railway 会自动设置 PORT 环境变量
const REAL_SERVER_PORT = process.env.PORT || 8080;

// 不再代理到后端服务器
const BACKEND_SERVER_URL = null;
const REAL_WECHAT_CONFIG = {
    appid: 'wx94289b0d2ca7a802',
    secret: '10409c1193a326a7b328f675b1776195'
};
const getLocalIP = () => '127.0.0.1';
const MOCK_SERVER_CONFIG = {
    host: '0.0.0.0',
    port: REAL_SERVER_PORT,
    url: `http://0.0.0.0:${REAL_SERVER_PORT}`
};
const getCurrentServerConfig = () => {
    if (USE_MOCK_SERVER) {
        return {
            mode: 'mock',
            url: MOCK_SERVER_CONFIG.url,
            host: MOCK_SERVER_CONFIG.host,
            port: MOCK_SERVER_CONFIG.port,
            wechat: {
                useMock: true,
                appid: 'wx94289b0d2ca7a802',
                secret: '10409c1193a326a7b328f675b1776195'
            }
        };
    } else {
        return {
            mode: 'real',
            url: REAL_SERVER_URL,
            port: REAL_SERVER_PORT,
            wechat: {
                useMock: false,
                appid: REAL_WECHAT_CONFIG.appid,
                secret: REAL_WECHAT_CONFIG.secret
            }
        };
    }
};
const printConfig = () => {
    const config = getCurrentServerConfig();
    console.log('═══════════════════════════════════════');
    console.log('📋 服务器配置信息');
    console.log('═══════════════════════════════════════');
    console.log(`模式: ${config.mode === 'mock' ? '🧪 模拟服务器' : '🌐 真实服务器'}`);
    console.log(`地址: ${config.url}`);
    console.log(`端口: ${config.port}`);
    console.log(`微信登录: ${config.wechat.useMock ? '模拟模式' : '真实模式'}`);
    console.log('═══════════════════════════════════════');
};
module.exports = {
    USE_MOCK_SERVER,
    MOCK_SERVER_CONFIG,
    REAL_SERVER_URL,
    REAL_SERVER_PORT,
    BACKEND_SERVER_URL,
    REAL_WECHAT_CONFIG,
    getCurrentServerConfig,
    printConfig,
    LOCAL_SERVER_URL,
};
