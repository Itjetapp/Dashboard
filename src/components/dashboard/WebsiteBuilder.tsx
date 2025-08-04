import { useState, useRef, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Type, 
  Image, 
  Square, 
  Play, 
  Save, 
  Eye, 
  Code,
  Palette,
  Layout,
  Smartphone,
  Monitor,
  Tablet,
  Download,
  Share2,
  Heading1,
  Heading2,
  Heading3,
  List,
  Link,
  Video,
  FileText,
  Grid,
  Columns,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Trash2,
  Copy,
  Undo,
  Redo,
  Settings,
  Plus,
  Minus,
  RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Element {
  id: string;
  type: 'text' | 'heading1' | 'heading2' | 'heading3' | 'image' | 'button' | 'container' | 'list' | 'link' | 'video' | 'divider' | 'spacer';
  content: string;
  style: {
    position: { x: number; y: number };
    size: { width: number; height: number };
    color?: string;
    backgroundColor?: string;
    fontSize?: number;
    fontWeight?: string;
    textAlign?: 'left' | 'center' | 'right';
    borderRadius?: number;
    borderWidth?: number;
    borderColor?: string;
    padding?: number;
    margin?: number;
    opacity?: number;
    zIndex?: number;
  };
}

interface Template {
  id: string;
  name: string;
  elements: Element[];
  thumbnail: string;
}

const elementTypes = [
  { type: 'heading1', icon: Heading1, label: 'Heading 1', color: 'bg-red-500' },
  { type: 'heading2', icon: Heading2, label: 'Heading 2', color: 'bg-orange-500' },
  { type: 'heading3', icon: Heading3, label: 'Heading 3', color: 'bg-yellow-500' },
  { type: 'text', icon: Type, label: 'Text', color: 'bg-blue-500' },
  { type: 'image', icon: Image, label: 'Image', color: 'bg-green-500' },
  { type: 'button', icon: Square, label: 'Button', color: 'bg-purple-500' },
  { type: 'container', icon: Layout, label: 'Container', color: 'bg-indigo-500' },
  { type: 'list', icon: List, label: 'List', color: 'bg-pink-500' },
  { type: 'link', icon: Link, label: 'Link', color: 'bg-teal-500' },
  { type: 'video', icon: Video, label: 'Video', color: 'bg-cyan-500' },
  { type: 'divider', icon: Minus, label: 'Divider', color: 'bg-gray-500' },
  { type: 'spacer', icon: Plus, label: 'Spacer', color: 'bg-slate-500' },
];

const templates: Template[] = [
  {
    id: 'landing',
    name: 'Landing Page',
    thumbnail: 'https://via.placeholder.com/200x150/e2e8f0/64748b?text=Landing',
    elements: [
      {
        id: '1',
        type: 'heading1',
        content: 'Welcome to Our Website',
        style: {
          position: { x: 100, y: 50 },
          size: { width: 400, height: 60 },
          color: '#1f2937',
          fontSize: 32,
          fontWeight: 'bold',
          textAlign: 'center',
        }
      },
      {
        id: '2',
        type: 'text',
        content: 'Create amazing websites with our drag and drop builder',
        style: {
          position: { x: 100, y: 130 },
          size: { width: 400, height: 40 },
          color: '#6b7280',
          fontSize: 16,
          textAlign: 'center',
        }
      },
      {
        id: '3',
        type: 'button',
        content: 'Get Started',
        style: {
          position: { x: 200, y: 200 },
          size: { width: 150, height: 50 },
          color: '#ffffff',
          backgroundColor: '#3b82f6',
          fontSize: 16,
          fontWeight: 'bold',
          borderRadius: 8,
        }
      }
    ]
  },
  {
    id: 'contact',
    name: 'Contact Form',
    thumbnail: 'https://via.placeholder.com/200x150/e2e8f0/64748b?text=Contact',
    elements: [
      {
        id: '1',
        type: 'heading2',
        content: 'Contact Us',
        style: {
          position: { x: 100, y: 50 },
          size: { width: 300, height: 50 },
          color: '#1f2937',
          fontSize: 24,
          fontWeight: 'bold',
          textAlign: 'center',
        }
      },
      {
        id: '2',
        type: 'container',
        content: '',
        style: {
          position: { x: 50, y: 120 },
          size: { width: 400, height: 300 },
          backgroundColor: '#f9fafb',
          borderRadius: 12,
          padding: 20,
        }
      }
    ]
  }
];

export function WebsiteBuilder() {
  const [elements, setElements] = useState<Element[]>([]);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isPreview, setIsPreview] = useState(false);
  const [activeTab, setActiveTab] = useState('elements');
  const [history, setHistory] = useState<Element[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Save to history
  const saveToHistory = useCallback((newElements: Element[]) => {
    setHistory(prev => [...prev.slice(0, historyIndex + 1), newElements]);
    setHistoryIndex(prev => prev + 1);
  }, [historyIndex]);

  const addElement = useCallback((type: string) => {
    const newElement: Element = {
      id: Math.random().toString(36).substr(2, 9),
      type: type as Element['type'],
      content: getDefaultContent(type),
      style: getDefaultStyle(type),
    };
    const newElements = [...elements, newElement];
    setElements(newElements);
    saveToHistory(newElements);
  }, [elements, saveToHistory]);

  const getDefaultContent = (type: string): string => {
    switch (type) {
      case 'heading1': return 'Main Heading';
      case 'heading2': return 'Sub Heading';
      case 'heading3': return 'Section Heading';
      case 'text': return 'Sample text content';
      case 'button': return 'Click Me';
      case 'image': return 'https://via.placeholder.com/300x200';
      case 'list': return 'Item 1\nItem 2\nItem 3';
      case 'link': return 'Learn More';
      case 'video': return 'https://www.youtube.com/embed/dQw4w9WgXcQ';
      case 'divider': return '';
      case 'spacer': return '';
      default: return '';
    }
  };

  const getDefaultStyle = (type: string) => {
    const baseStyle = {
      position: { x: 50, y: 50 },
      size: { width: 200, height: 40 },
      color: '#333333',
      backgroundColor: 'transparent',
      fontSize: 16,
      fontWeight: 'normal',
      textAlign: 'left' as const,
      borderRadius: 0,
      borderWidth: 0,
      borderColor: 'transparent',
      padding: 0,
      margin: 0,
      opacity: 1,
      zIndex: 1,
    };

    switch (type) {
      case 'heading1':
        return { ...baseStyle, fontSize: 32, fontWeight: 'bold', size: { width: 400, height: 60 } };
      case 'heading2':
        return { ...baseStyle, fontSize: 24, fontWeight: 'bold', size: { width: 300, height: 50 } };
      case 'heading3':
        return { ...baseStyle, fontSize: 20, fontWeight: 'bold', size: { width: 250, height: 45 } };
      case 'button':
        return { ...baseStyle, backgroundColor: '#3b82f6', color: '#ffffff', borderRadius: 8, size: { width: 120, height: 40 } };
      case 'image':
        return { ...baseStyle, size: { width: 300, height: 200 } };
      case 'container':
        return { ...baseStyle, backgroundColor: '#f9fafb', borderRadius: 12, size: { width: 300, height: 200 } };
      case 'list':
        return { ...baseStyle, size: { width: 200, height: 100 } };
      case 'link':
        return { ...baseStyle, color: '#3b82f6', size: { width: 100, height: 30 } };
      case 'video':
        return { ...baseStyle, size: { width: 400, height: 225 } };
      case 'divider':
        return { ...baseStyle, backgroundColor: '#e5e7eb', size: { width: 400, height: 2 } };
      case 'spacer':
        return { ...baseStyle, size: { width: 400, height: 40 } };
      default:
        return baseStyle;
    }
  };

  const updateElement = useCallback((id: string, updates: Partial<Element>) => {
    const newElements = elements.map(el => el.id === id ? { ...el, ...updates } : el);
    setElements(newElements);
    saveToHistory(newElements);
  }, [elements, saveToHistory]);

  const deleteElement = useCallback((id: string) => {
    const newElements = elements.filter(el => el.id !== id);
    setElements(newElements);
    setSelectedElement(null);
    saveToHistory(newElements);
  }, [elements, saveToHistory]);

  const duplicateElement = useCallback((id: string) => {
    const element = elements.find(el => el.id === id);
    if (element) {
      const newElement = {
        ...element,
        id: Math.random().toString(36).substr(2, 9),
        style: {
          ...element.style,
          position: { x: element.style.position.x + 20, y: element.style.position.y + 20 }
        }
      };
      const newElements = [...elements, newElement];
      setElements(newElements);
      saveToHistory(newElements);
    }
  }, [elements, saveToHistory]);

  const loadTemplate = useCallback((template: Template) => {
    setElements(template.elements);
    saveToHistory(template.elements);
  }, [saveToHistory]);

  const handleDragStart = useCallback((e: React.DragEvent, elementId: string) => {
    setDraggedElement(elementId);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedElement || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    updateElement(draggedElement, {
      style: {
        ...elements.find(el => el.id === draggedElement)?.style,
        position: { x, y }
      }
    });

    setDraggedElement(null);
  }, [draggedElement, elements, updateElement]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1);
      setElements(history[historyIndex - 1]);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
      setElements(history[historyIndex + 1]);
    }
  }, [history, historyIndex]);

  const selectedEl = elements.find(el => el.id === selectedElement);

  const getCanvasWidth = () => {
    switch (viewMode) {
      case 'mobile': return 375;
      case 'tablet': return 768;
      default: return 1200;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Drag & Drop Website Builder</h1>
        <p className="text-muted-foreground">
          Professional drag-and-drop website builder with templates and advanced styling
        </p>
      </div>

      {/* Toolbar */}
      <Card className="hover:shadow-elegant transition-all duration-300">
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5 text-primary" />
                Builder Tools
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              {/* History Controls */}
              <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={undo}
                  disabled={historyIndex <= 0}
                >
                  <Undo className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={redo}
                  disabled={historyIndex >= history.length - 1}
                >
                  <Redo className="w-4 h-4" />
                </Button>
              </div>

              {/* Device Preview */}
              <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
                <Button
                  variant={viewMode === 'desktop' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('desktop')}
                  className={viewMode === 'desktop' ? 'bg-gradient-primary' : ''}
                >
                  <Monitor className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'tablet' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('tablet')}
                  className={viewMode === 'tablet' ? 'bg-gradient-primary' : ''}
                >
                  <Tablet className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'mobile' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('mobile')}
                  className={viewMode === 'mobile' ? 'bg-gradient-primary' : ''}
                >
                  <Smartphone className="w-4 h-4" />
                </Button>
              </div>
              
              <Button
                variant={isPreview ? 'default' : 'outline'}
                onClick={() => setIsPreview(!isPreview)}
                className={isPreview ? 'bg-gradient-primary' : ''}
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button className="bg-gradient-primary hover:shadow-glow">
                <Share2 className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="elements">Elements</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="elements" className="mt-4">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {elementTypes.map((type) => (
                  <Button
                    key={type.type}
                    variant="outline"
                    size="sm"
                    onClick={() => addElement(type.type)}
                    className="flex flex-col items-center gap-2 h-20 hover:shadow-elegant transition-all duration-300"
                  >
                    <div className={cn("w-4 h-4 rounded", type.color)} />
                    <type.icon className="w-4 h-4" />
                    <span className="text-xs">{type.label}</span>
                  </Button>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="templates" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer hover:shadow-elegant transition-all duration-300"
                    onClick={() => loadTemplate(template)}
                  >
                    <CardContent className="p-4">
                      <img
                        src={template.thumbnail}
                        alt={template.name}
                        className="w-full h-24 object-cover rounded mb-2"
                      />
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {template.elements.length} elements
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="mt-4">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Canvas Background</label>
                  <Input
                    type="color"
                    defaultValue="#ffffff"
                    className="mt-1 h-10"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Grid Snap</label>
                  <Select defaultValue="10">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5px</SelectItem>
                      <SelectItem value="10">10px</SelectItem>
                      <SelectItem value="20">20px</SelectItem>
                      <SelectItem value="off">Off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Canvas */}
        <div className="lg:col-span-3">
          <Card className="hover:shadow-elegant transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle>Canvas</CardTitle>
                <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
                  {viewMode} - {getCanvasWidth()}px
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center p-4 bg-muted/20 rounded-lg">
                <div
                  ref={canvasRef}
                  className="relative bg-white border-2 border-dashed border-muted-foreground/30 rounded-lg overflow-hidden transition-all duration-300"
                  style={{ 
                    width: getCanvasWidth(), 
                    height: 600,
                    transform: viewMode === 'mobile' ? 'scale(0.8)' : viewMode === 'tablet' ? 'scale(0.9)' : 'scale(1)',
                    transformOrigin: 'top center'
                  }}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  {elements.map((element) => (
                    <div
                      key={element.id}
                      draggable={!isPreview}
                      onDragStart={(e) => handleDragStart(e, element.id)}
                      onClick={() => !isPreview && setSelectedElement(element.id)}
                      className={cn(
                        "absolute cursor-move transition-all duration-200",
                        selectedElement === element.id && !isPreview && "ring-2 ring-primary ring-opacity-50",
                        isPreview && "cursor-default"
                      )}
                      style={{
                        left: element.style.position.x,
                        top: element.style.position.y,
                        width: element.style.size.width,
                        height: element.style.size.height,
                        color: element.style.color,
                        backgroundColor: element.style.backgroundColor,
                        fontSize: element.style.fontSize,
                        fontWeight: element.style.fontWeight,
                        textAlign: element.style.textAlign,
                        borderRadius: element.style.borderRadius,
                        borderWidth: element.style.borderWidth,
                        borderColor: element.style.borderColor,
                        padding: element.style.padding,
                        margin: element.style.margin,
                        opacity: element.style.opacity,
                        zIndex: element.style.zIndex,
                      }}
                    >
                      {element.type === 'text' && (
                        <div className="w-full h-full flex items-center justify-start p-2">
                          {element.content}
                        </div>
                      )}
                      {element.type.startsWith('heading') && (
                        <div className="w-full h-full flex items-center justify-start p-2 font-bold">
                          {element.content}
                        </div>
                      )}
                      {element.type === 'button' && (
                        <div className="w-full h-full flex items-center justify-center rounded-md shadow-sm font-medium hover:opacity-90 transition-opacity">
                          {element.content}
                        </div>
                      )}
                      {element.type === 'image' && (
                        <img
                          src={element.content}
                          alt="Element"
                          className="w-full h-full object-cover rounded-md"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/300x200/e2e8f0/64748b?text=Image';
                          }}
                        />
                      )}
                      {element.type === 'container' && (
                        <div className="w-full h-full border-2 border-dashed border-muted-foreground/30 rounded-md flex items-center justify-center">
                          <span className="text-muted-foreground text-sm">Container</span>
                        </div>
                      )}
                      {element.type === 'list' && (
                        <div className="w-full h-full p-2">
                          {element.content.split('\n').map((item, index) => (
                            <div key={index} className="flex items-center gap-2 mb-1">
                              <div className="w-2 h-2 bg-current rounded-full" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {element.type === 'link' && (
                        <div className="w-full h-full flex items-center justify-start p-2 underline cursor-pointer">
                          {element.content}
                        </div>
                      )}
                      {element.type === 'video' && (
                        <iframe
                          src={element.content}
                          className="w-full h-full rounded-md"
                          frameBorder="0"
                          allowFullScreen
                        />
                      )}
                      {element.type === 'divider' && (
                        <div className="w-full h-full bg-current" />
                      )}
                      {element.type === 'spacer' && (
                        <div className="w-full h-full" />
                      )}
                    </div>
                  ))}
                  
                  {elements.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Layout className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-lg font-medium text-muted-foreground">Start Building</p>
                        <p className="text-sm text-muted-foreground">Drag elements from the toolbar or choose a template</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Properties Panel */}
        <div className="space-y-4">
          <Card className="hover:shadow-elegant transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                Properties
              </CardTitle>
              <CardDescription>
                {selectedEl ? `Editing ${selectedEl.type}` : 'Select an element to edit'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedEl ? (
                <>
                  <div>
                    <label className="text-sm font-medium">Content</label>
                    {selectedEl.type === 'text' || selectedEl.type === 'button' || selectedEl.type.startsWith('heading') ? (
                      <Input
                        value={selectedEl.content}
                        onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                        className="mt-1"
                      />
                    ) : selectedEl.type === 'image' || selectedEl.type === 'video' ? (
                      <Input
                        value={selectedEl.content}
                        onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                        placeholder="URL"
                        className="mt-1"
                      />
                    ) : selectedEl.type === 'list' ? (
                      <Textarea
                        value={selectedEl.content}
                        onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                        placeholder="Enter list items (one per line)"
                        className="mt-1"
                        rows={4}
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground mt-1">No content to edit</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium">Width</label>
                      <Input
                        type="number"
                        value={selectedEl.style.size.width}
                        onChange={(e) => updateElement(selectedEl.id, {
                          style: {
                            ...selectedEl.style,
                            size: { ...selectedEl.style.size, width: parseInt(e.target.value) || 0 }
                          }
                        })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Height</label>
                      <Input
                        type="number"
                        value={selectedEl.style.size.height}
                        onChange={(e) => updateElement(selectedEl.id, {
                          style: {
                            ...selectedEl.style,
                            size: { ...selectedEl.style.size, height: parseInt(e.target.value) || 0 }
                          }
                        })}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  {(selectedEl.type === 'text' || selectedEl.type === 'button' || selectedEl.type.startsWith('heading')) && (
                    <>
                      <div>
                        <label className="text-sm font-medium">Text Color</label>
                        <Input
                          type="color"
                          value={selectedEl.style.color}
                          onChange={(e) => updateElement(selectedEl.id, {
                            style: { ...selectedEl.style, color: e.target.value }
                          })}
                          className="mt-1 h-10"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Font Size</label>
                        <Input
                          type="number"
                          value={selectedEl.style.fontSize}
                          onChange={(e) => updateElement(selectedEl.id, {
                            style: { ...selectedEl.style, fontSize: parseInt(e.target.value) || 16 }
                          })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Text Align</label>
                        <Select
                          value={selectedEl.style.textAlign}
                          onValueChange={(value) => updateElement(selectedEl.id, {
                            style: { ...selectedEl.style, textAlign: value as 'left' | 'center' | 'right' }
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="left">Left</SelectItem>
                            <SelectItem value="center">Center</SelectItem>
                            <SelectItem value="right">Right</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {(selectedEl.type === 'button' || selectedEl.type === 'container') && (
                    <div>
                      <label className="text-sm font-medium">Background</label>
                      <Input
                        type="color"
                        value={selectedEl.style.backgroundColor}
                        onChange={(e) => updateElement(selectedEl.id, {
                          style: { ...selectedEl.style, backgroundColor: e.target.value }
                        })}
                        className="mt-1 h-10"
                      />
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => duplicateElement(selectedEl.id)}
                      className="flex-1"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Duplicate
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteElement(selectedEl.id)}
                      className="flex-1"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <Square className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Select an element on the canvas to edit its properties
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Builder Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Elements</span>
                <Badge variant="secondary">{elements.length}</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>View Mode</span>
                <Badge className="bg-gradient-primary">{viewMode}</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Canvas Size</span>
                <Badge variant="outline">{getCanvasWidth()}px</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>History</span>
                <Badge variant="outline">{historyIndex + 1}/{history.length}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}