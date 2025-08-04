import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Code,
  Play,
  Save,
  Download,
  Upload,
  FolderOpen,
  File,
  Search,
  Settings,
  Terminal,
  Eye,
  Copy,
  RefreshCw
} from "lucide-react";

const codeTemplates = {
  react: `import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Welcome to ItJetApp!');

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>{message}</h1>
        <div className="counter">
          <button onClick={() => setCount(count - 1)}>-</button>
          <span className="count">{count}</span>
          <button onClick={() => setCount(count + 1)}>+</button>
        </div>
      </header>
    </div>
  );
}

export default App;`,
  
  node: `const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ];
  res.json(users);
});

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  const newUser = { 
    id: Date.now(), 
    name, 
    email,
    createdAt: new Date().toISOString()
  };
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`,

  python: `from flask import Flask, jsonify, request
from datetime import datetime
import uuid

app = Flask(__name__)

# Sample data
users = [
    {"id": 1, "name": "John Doe", "email": "john@example.com"},
    {"id": 2, "name": "Jane Smith", "email": "jane@example.com"}
]

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify(users)

@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.get_json()
    new_user = {
        'id': len(users) + 1,
        'name': data.get('name'),
        'email': data.get('email'),
        'created_at': datetime.now().isoformat()
    }
    users.append(new_user)
    return jsonify(new_user), 201

if __name__ == '__main__':
    app.run(debug=True, port=5000)`
};

export function CodeEditor() {
  const [activeFile, setActiveFile] = useState('App.jsx');
  const [language, setLanguage] = useState<'react' | 'node' | 'python'>('react');
  const [code, setCode] = useState(codeTemplates.react);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const files = [
    { name: 'App.jsx', language: 'react', icon: '⚛️' },
    { name: 'server.js', language: 'node', icon: '🟢' },
    { name: 'main.py', language: 'python', icon: '🐍' },
  ];

  const handleFileSelect = (file: any) => {
    setActiveFile(file.name);
    setLanguage(file.language);
    setCode(codeTemplates[file.language as keyof typeof codeTemplates]);
  };

  const runCode = () => {
    setIsRunning(true);
    
    // Simulate code execution
    setTimeout(() => {
      const outputs = {
        react: `✓ Compiled successfully!
✓ React app started on http://localhost:3000
✓ Hot reloading enabled
✓ All tests passed (3/3)

Build completed in 2.3s`,
        
        node: `✓ Server started successfully
✓ Listening on port 3000
✓ Database connected
✓ All middleware loaded
✓ API endpoints registered

Server ready for requests!`,
        
        python: `✓ Flask application starting...
✓ Running on http://127.0.0.1:5000
✓ Debug mode: ON
✓ Database migrations completed
✓ All routes registered

Application started successfully!`
      };
      
      setOutput(outputs[language]);
      setIsRunning(false);
    }, 2000);
  };

  const getLanguageColor = (lang: string) => {
    switch (lang) {
      case 'react': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'node': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'python': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Code Editor</h1>
        <p className="text-muted-foreground">
          Professional development environment with syntax highlighting and real-time execution
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* File Explorer */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FolderOpen className="w-5 h-5 text-primary" />
                Explorer
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2">
                {files.map((file) => (
                  <div
                    key={file.name}
                    onClick={() => handleFileSelect(file)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      activeFile === file.name 
                        ? 'bg-gradient-primary text-primary-foreground shadow-glow' 
                        : 'bg-surface-elevated hover:bg-surface-hover'
                    }`}
                  >
                    <span className="text-lg">{file.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{file.name}</p>
                      <Badge className={`text-xs border ${getLanguageColor(file.language)}`}>
                        {file.language}
                      </Badge>
                    </div>
                    <File className="w-4 h-4 opacity-60" />
                  </div>
                ))}
              </div>
              
              <div className="mt-6 space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload File
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Export Project
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Code Editor */}
        <div className="lg:col-span-3 space-y-6">
          {/* Editor Toolbar */}
          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary" />
                    <span className="font-medium">{activeFile}</span>
                    <Badge className={`border ${getLanguageColor(language)}`}>
                      {language}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button 
                    onClick={runCode}
                    disabled={isRunning}
                    className="bg-gradient-primary hover:shadow-glow"
                  >
                    {isRunning ? (
                      <RefreshCw className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Play className="w-4 h-4 mr-2" />
                    )}
                    Run Code
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Code Editor Area */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-0">
              <div className="relative">
                {/* Line Numbers */}
                <div className="absolute left-0 top-0 bottom-0 w-12 bg-surface-elevated border-r border-border/50 text-muted-foreground text-sm flex flex-col items-center py-4 space-y-1">
                  {Array.from({ length: code.split('\n').length }, (_, i) => (
                    <span key={i} className="leading-6 text-xs">
                      {i + 1}
                    </span>
                  ))}
                </div>
                
                {/* Code Area */}
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-96 pl-16 p-4 bg-transparent text-foreground font-mono text-sm resize-none focus:outline-none"
                  style={{ 
                    lineHeight: '1.5',
                    tabSize: 2,
                  }}
                  spellCheck={false}
                />
              </div>
            </CardContent>
          </Card>

          {/* Output Terminal */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" />
                  Terminal Output
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    Ready
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              {output || isRunning ? (
                <div className="bg-black/80 rounded-lg p-4 font-mono text-sm">
                  {isRunning ? (
                    <div className="flex items-center gap-2 text-yellow-400">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Executing code...</span>
                    </div>
                  ) : (
                    <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Terminal className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Run your code to see output here</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Editor Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1">Syntax Highlighting</h3>
                <p className="text-sm text-muted-foreground">
                  Full language support with intelligent highlighting
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-cyber rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Play className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Live Execution</h3>
                <p className="text-sm text-muted-foreground">
                  Run code instantly with real-time feedback
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-neon rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Save className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Auto Save</h3>
                <p className="text-sm text-muted-foreground">
                  Never lose your work with automatic saving
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}