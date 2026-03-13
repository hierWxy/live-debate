const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, '..', 'data');

function readData(filename) {
    const filePath = path.join(DATA_DIR, `${filename}.json`);
    if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    return null;
}

function writeData(filename, data) {
    const filePath = path.join(DATA_DIR, `${filename}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ==================== 直播流管理 API ====================

app.get('/api/v1/admin/streams', (req, res) => {
    const streams = readData('streams') || [];
    res.json({ success: true, streams });
});

app.post('/api/v1/admin/streams', (req, res) => {
    const { name, url, description } = req.body;
    const streams = readData('streams') || [];
    const newStream = {
        id: `stream-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name,
        url: url || '',
        description: description || '',
        enabled: true,
        createdAt: new Date().toISOString()
    };
    streams.push(newStream);
    writeData('streams', streams);
    res.json({ success: true, data: newStream });
});

app.delete('/api/v1/admin/streams/:id', (req, res) => {
    const { id } = req.params;
    let streams = readData('streams') || [];
    streams = streams.filter(s => s.id !== id);
    writeData('streams', streams);
    res.json({ success: true, message: '删除成功' });
});

// ==================== Dashboard API ====================

app.get('/api/v1/admin/dashboard', (req, res) => {
    const streams = readData('streams') || [];
    const statistics = readData('statistics') || { totalVotes: 0, totalUsers: 0 };
    const debate = readData('debate') || { title: '辩论主题' };
    
    res.json({
        success: true,
        data: {
            totalUsers: statistics.totalUsers || 0,
            activeUsers: Math.floor(Math.random() * 100) + 10,
            isLive: streams.some(s => s.enabled),
            totalVotes: statistics.totalVotes || 0,
            leftVotes: Math.floor((statistics.totalVotes || 0) / 2),
            rightVotes: Math.ceil((statistics.totalVotes || 0) / 2),
            leftPercentage: 50,
            rightPercentage: 50,
            debateTopic: debate
        }
    });
});

// ==================== 投票 API ====================

app.get('/api/votes', (req, res) => {
    const statistics = readData('statistics') || { totalVotes: 0 };
    res.json({
        leftVotes: Math.floor((statistics.totalVotes || 0) / 2),
        rightVotes: Math.ceil((statistics.totalVotes || 0) / 2),
        leftPercentage: 50,
        rightPercentage: 50
    });
});

app.post('/api/user-vote', (req, res) => {
    const { position, streamId } = req.body;
    let statistics = readData('statistics') || { totalVotes: 0 };
    statistics.totalVotes = (statistics.totalVotes || 0) + 1;
    writeData('statistics', statistics);
    res.json({ success: true, message: '投票成功' });
});

// ==================== 辩论主题 API ====================

app.get('/api/debate-topic', (req, res) => {
    const debate = readData('debate') || {
        title: '如果有一个能一键消除痛苦的按钮，你会按吗？',
        leftPosition: '会按',
        rightPosition: '不会按'
    };
    res.json(debate);
});

// ==================== 评委管理 API ====================

app.get('/api/v1/admin/judges', (req, res) => {
    const { stream_id } = req.query;
    const judges = readData('judges') || {};
    res.json({ success: true, data: judges[stream_id] || [] });
});

app.post('/api/v1/admin/judges', (req, res) => {
    const { stream_id, judges: judgesList } = req.body;
    const judges = readData('judges') || {};
    judges[stream_id] = judgesList.map((j, i) => ({
        id: j.id || `judge-${Date.now()}-${i}`,
        name: j.name,
        role: j.role || '评委',
        avatar: j.avatar || './assets/images/judges/osmanthus.jpg',
        votes: j.votes || 0,
        updatedAt: new Date().toISOString()
    }));
    writeData('judges', judges);
    res.json({ success: true, data: judges[stream_id], message: '评委信息保存成功' });
});

// ==================== 辩论流程 API ====================

app.get('/api/admin/debate-flow', (req, res) => {
    const { stream_id } = req.query;
    const debateFlow = readData('debate-flow') || {};
    res.json({ success: true, data: debateFlow[stream_id] || { segments: [] } });
});

app.post('/api/admin/debate-flow', (req, res) => {
    const { stream_id, segments } = req.body;
    const debateFlow = readData('debate-flow') || {};
    debateFlow[stream_id] = {
        streamId: stream_id,
        segments: segments.map((s, i) => ({
            id: s.id || `segment-${Date.now()}-${i}`,
            name: s.name,
            duration: s.duration || 180,
            side: s.side || 'both',
            order: i
        })),
        updatedAt: new Date().toISOString()
    };
    writeData('debate-flow', debateFlow);
    res.json({ success: true, data: debateFlow[stream_id], message: '流程配置保存成功' });
});

// ==================== AI内容管理 API ====================

app.get('/api/v1/admin/ai-content/list', (req, res) => {
    const { page = 1, pageSize = 20 } = req.query;
    const aiContent = readData('ai-content') || [];
    const total = aiContent.length;
    const startIndex = (parseInt(page) - 1) * parseInt(pageSize);
    const items = aiContent.slice(startIndex, startIndex + parseInt(pageSize));
    
    res.json({
        success: true,
        data: { items, total, page: parseInt(page), pageSize: parseInt(pageSize) }
    });
});

app.delete('/api/admin/ai/content/:contentId', (req, res) => {
    const { contentId } = req.params;
    let aiContent = readData('ai-content') || [];
    aiContent = aiContent.filter(c => c.id !== contentId);
    writeData('ai-content', aiContent);
    res.json({ success: true, message: '内容已删除' });
});

// ==================== 微信登录 API ====================

app.post('/api/wechat-login', (req, res) => {
    const { code } = req.body;
    res.json({
        success: true,
        data: {
            openid: `mock_openid_${Date.now()}`,
            session_key: 'mock_session_key',
            token: `token_${Date.now()}`
        }
    });
});

// ==================== 默认路由 ====================

app.get('/', (req, res) => {
    res.redirect('/admin/index.html');
});

module.exports = app;
