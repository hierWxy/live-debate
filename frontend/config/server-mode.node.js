// config/server-mode.node.js (Node.js后端专用)
// 部署时设置环境变量：BACKEND_SERVER_URL=https://your-gateway.up.railway.app
const USE_MOCK_SERVER = process.env.USE_MOCK_SERVER !== 'false'; // 默认使用模拟服务器
const LOCAL_SERVER_URL = 'http://localhost:8080';

// 部署服务器配置：使用环境变量或默认端口
const DEPLOY_PORT = process.env.PORT || 8081;
const REAL_SERVER_URL = `http://localhost:${DEPLOY_PORT}`;
const REAL_SERVER_PORT = DEPLOY_PORT;

// 后端网关服务器配置（Railway部署时设置）
// 如果部署到Railway，设置环境变量 BACKEND_SERVER_URL=https://xxx.up.railway.app
const BACKEND_SERVER_URL = process.env.BACKEND_SERVER_URL || null;

// 是否优先使用后端服务器（部署时设为 true）
// 本地开发：false，Railway部署：true
const PRIORITIZE_BACKEND_SERVER = process.env.PRIORITIZE_BACKEND_SERVER === 'true';

const REAL_WECHAT_CONFIG = {
    appid: 'wx94289b0d2ca7a802',
    secret: '10409c1193a326a7b328f675b1776195'
};

const getLocalIP = () => '192.168.31.189';

const MOCK_SERVER_CONFIG = {
    host: getLocalIP(),
    port: 8080,
    url: `http://${getLocalIP()}:8080`
};

const getCurrentServerConfig = () => {
    // 如果设置了 BACKEND_SERVER_URL，则优先使用后端网关
    if (BACKEND_SERVER_URL) {
        return {
            mode: 'production',
            url: BACKEND_SERVER_URL,
            port: DEPLOY_PORT,
            gatewayUrl: BACKEND_SERVER_URL,
            wechat: {
                useMock: false,
                appid: REAL_WECHAT_CONFIG.appid,
                secret: REAL_WECHAT_CONFIG.secret
            }
        };
    }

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
            port: DEPLOY_PORT,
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
    console.log(`模式: ${config.mode === 'mock' ? '🧪 模拟服务器' : config.mode === 'production' ? '🌐 生产环境' : '🌐 真实服务器'}`);
    console.log(`地址: ${config.url}`);
    if (config.mode === 'mock') {
        console.log(`本地访问: http://localhost:${config.port}`);
        console.log(`局域网访问: ${config.url}`);
    }
    if (config.gatewayUrl) {
        console.log(`网关地址: ${config.gatewayUrl}`);
    }
    console.log(`微信登录: ${config.wechat.useMock ? '模拟模式' : '真实模式'}`);
    if (!config.wechat.useMock) {
        console.log(`微信 AppID: ${config.wechat.appid}`);
    }
    console.log('═══════════════════════════════════════');
};

module.exports = {
	USE_MOCK_SERVER,
	MOCK_SERVER_CONFIG,
	REAL_SERVER_URL,
	REAL_SERVER_PORT,
	REAL_WECHAT_CONFIG,
	BACKEND_SERVER_URL,
	PRIORITIZE_BACKEND_SERVER,
	getCurrentServerConfig,
	printConfig,
	LOCAL_SERVER_URL,
};
