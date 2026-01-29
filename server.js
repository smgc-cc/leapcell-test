const express = require('express');
const app = express();
const port = 3000;

// 定义一个简单的 HTML 页面，包含 OpenAI 接口使用说明
const htmlContent = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OpenAI API 指南</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .gradient-bg { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
    </style>
</head>
<body class="bg-gray-50 min-h-screen">

    <div class="gradient-bg h-64 w-full flex items-center justify-center text-white">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-2">OpenAI API 使用指南</h1>
            <p class="opacity-80">快速上手全球最强大的 AI 接口</p>
        </div>
    </div>

    <main class="max-w-4xl mx-auto -mt-16 px-4 pb-12">
        <div class="bg-white rounded-xl shadow-lg p-8 md:p-12">
            
            <section class="mb-10">
                <h2 class="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                    <span class="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">01</span>
                    快速开始步骤
                </h2>
                
                <div class="space-y-6">
                    <div class="flex items-start">
                        <div class="ml-4">
                            <h3 class="font-medium text-gray-900">获取 API Key</h3>
                            <p class="text-gray-600 mt-1">前往 <a href="https://platform.openai.com/" class="text-indigo-600 hover:underline">OpenAI Dashboard</a> 注册并生成你的专属密钥。</p>
                        </div>
                    </div>

                    <div class="flex items-start">
                        <div class="ml-4">
                            <h3 class="font-medium text-gray-900">身份验证</h3>
                            <p class="text-gray-600 mt-1">在 HTTP 请求头中添加认证信息：</p>
                            <code class="block bg-gray-100 p-3 rounded mt-2 text-sm text-pink-600 font-mono">
                                Authorization: Bearer YOUR_API_KEY
                            </code>
                        </div>
                    </div>

                    <div class="flex items-start">
                        <div class="ml-4">
                            <h3 class="font-medium text-gray-900">发送请求</h3>
                            <p class="text-gray-600 mt-1">使用 POST 方法请求对应的模型端点，例如 <code>/v1/chat/completions</code>。</p>
                        </div>
                    </div>
                </div>
            </section>

            <hr class="my-10 border-gray-100">

            <div class="flex flex-col md:flex-row items-center justify-between bg-indigo-50 rounded-lg p-6">
                <div class="mb-4 md:mb-0">
                    <h4 class="text-indigo-900 font-semibold">需要更多帮助？</h4>
                    <p class="text-indigo-700 text-sm">查阅官方文档以获取详细的参数说明和示例代码。</p>
                </div>
                <a href="https://platform.openai.com/docs/api-reference" target="_blank" 
                   class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md">
                    查看完整文档
                </a>
            </div>
        </div>

        <footer class="text-center mt-10 text-gray-400 text-sm">
            &copy; 2026 API Docs Service. 服务状态: <span class="text-green-500 font-medium">运行中</span>
        </footer>
    </main>

</body>
</html>
`;

// 当访问根路径时，返回上述 HTML 内容
app.get('/', (req, res) => {
    res.send(htmlContent);
});

// 健康检查路由，返回服务状态
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Service is running'
    });
});

// 启动服务器
app.listen(port, () => {
    console.log(`服务器正在运行在 http://localhost:${port}`);
});
