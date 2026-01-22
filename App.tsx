
import React, { useState, useRef } from 'react';
import { 
  Upload, 
  RotateCw, 
  Box, 
  Layers, 
  Download, 
  Trash2, 
  Sparkles, 
  ChevronRight,
  Info,
  ArrowRight,
  HelpCircle,
  Home as HomeIcon,
  CheckCircle2,
  Settings2,
  ArrowLeft,
  Check,
  Eye,
  ArrowRightCircle,
  ArrowLeftCircle,
  ArrowDownCircle,
  Loader2,
  Maximize2,
  ShieldCheck,
  Target,
  Zap,
  Ban,
  Save,
  AlertCircle
} from 'lucide-react';
import { AngleConfig, ImageRef } from './types';
import { generateAngleImage } from './services/geminiService';
import { Button, Alert, TextField, Modal, AngleCard } from './components';

type Page = 'home' | 'upload' | 'config' | 'processing' | 'results' | 'help';

const INITIAL_ANGLES: AngleConfig[] = [
  { label: 'Frontal', angle: 0, description: '' },
  { label: 'Lateral direita', angle: 90, description: '' },
  { label: 'Traseira', angle: 180, description: '' },
  { label: 'Lateral esquerda', angle: 270, description: '' },
];

const ANGLE_ICONS = {
  0: Eye,
  90: ArrowRightCircle,
  180: ArrowDownCircle,
  270: ArrowLeftCircle
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [sourceImage, setSourceImage] = useState<ImageRef | null>(null);
  const [angles, setAngles] = useState<AngleConfig[]>(INITIAL_ANGLES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAngle, setSelectedAngle] = useState<AngleConfig | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startGeneration = () => {
    setCurrentPage('processing');
    processAll();
  };

  const processAll = async () => {
    if (!sourceImage) return;
    const updatedAngles = [...angles];
    
    for (let i = 0; i < updatedAngles.length; i++) {
      setCurrentIndex(i);
      updatedAngles[i] = { ...updatedAngles[i], loading: true, error: undefined };
      setAngles([...updatedAngles]);

      try {
        const result = await generateAngleImage(
          sourceImage.base64,
          sourceImage.mimeType,
          updatedAngles[i].label,
          updatedAngles[i].angle,
          updatedAngles[i].description
        );
        updatedAngles[i] = { ...updatedAngles[i], resultUrl: result, loading: false };
      } catch (err: any) {
        updatedAngles[i] = { ...updatedAngles[i], loading: false, error: 'Falha na geração' };
      }
      setAngles([...updatedAngles]);
    }
    setCurrentPage('results');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      const base64 = result.split(',')[1];
      setSourceImage({ base64, mimeType: file.type });
      setAngles(INITIAL_ANGLES.map(a => ({ ...a, resultUrl: undefined, error: undefined, loading: false })));
    };
    reader.readAsDataURL(file);
  };

  const updateAngleDescription = (index: number, desc: string) => {
    const newAngles = [...angles];
    newAngles[index].description = desc;
    setAngles(newAngles);
  };

  const downloadAll = () => {
    angles.forEach((angle) => {
      if (angle.resultUrl) {
        const link = document.createElement('a');
        link.href = angle.resultUrl;
        link.download = `angleview_${angle.angle}deg.png`;
        link.click();
      }
    });
  };

  const downloadOne = (angle: AngleConfig) => {
    if (angle.resultUrl) {
      const link = document.createElement('a');
      link.href = angle.resultUrl;
      link.download = `angleview_${angle.angle}deg.png`;
      link.click();
    }
  };

  // --- SUB-PAGES ---

  const Home = () => (
    <div className="flex flex-col items-center max-w-6xl mx-auto space-y-24 py-16">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold border border-blue-100 uppercase tracking-widest">
          <Sparkles className="w-4 h-4" /> Inteligência Artificial para Designers
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
          Gere imagens perfeitas em <span className="gradient-text">todos os ângulos.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Crie vistas técnicas de 0°, 90°, 180° e 270° mantendo 100% das características originais do seu objeto ou personagem.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="xl" onClick={() => setCurrentPage('upload')} icon={ArrowRight}>
            Começar
          </Button>
          <Button variant="outline" size="xl" onClick={() => setCurrentPage('help')} icon={HelpCircle}>
            Saiba Mais
          </Button>
        </div>
      </div>

      <section className="w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-slate-900">Como funciona o AngleView?</h2>
          <p className="text-slate-500">Três passos simples para ter seu blueprint completo.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Upload, title: "1. Envie sua imagem", desc: "Carregue a foto frontal do seu personagem, produto ou objeto em alta resolução." },
            { icon: Settings2, title: "2. Configure os ângulos", desc: "Adicione instruções personalizadas para cada vista (0°, 90°, 180°, 270°)." },
            { icon: Save, title: "3. Baixe os resultados", desc: "Exporte as imagens geradas diretamente para o seu software de 3D favorito." }
          ].map((step, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="text-slate-500 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const UploadPage = () => (
    <div className="max-w-3xl mx-auto py-12 space-y-10 animate-in fade-in duration-500">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold text-slate-900">Envie a imagem do objeto ou personagem</h2>
        <p className="text-slate-500 text-lg">Selecione uma imagem frontal clara para servir de base.</p>
      </div>

      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`group relative cursor-pointer border-3 border-dashed rounded-[3rem] p-16 flex flex-col items-center justify-center gap-8 transition-all duration-500 overflow-hidden ${
          sourceImage ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30'
        }`}
      >
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
        {sourceImage ? (
          <>
            <div className="relative z-10 w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img src={`data:${sourceImage.mimeType};base64,${sourceImage.base64}`} className="w-full h-full object-cover" alt="Preview" />
              <div className="absolute top-3 right-3 bg-emerald-500 text-white p-2 rounded-full shadow-lg scale-110">
                <Check className="w-6 h-6" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-bold text-emerald-900">Upload concluído!</p>
              <p className="text-emerald-600 font-medium underline decoration-dotted">Clique para trocar a imagem</p>
            </div>
          </>
        ) : (
          <>
            <div className="w-24 h-24 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-xl shadow-blue-100">
              <Upload className="w-12 h-12" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-2xl font-bold text-slate-900">Arraste e solte seu arquivo aqui</p>
              <p className="text-slate-400">Ou clique para navegar em seus arquivos</p>
            </div>
          </>
        )}
      </div>

      <Alert type="warning" title="Aviso Importante">
        Nenhuma característica original será alterada sem sua autorização. 
        O AngleView preserva a integridade visual do seu design durante todo o processo.
      </Alert>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="outline" size="lg" className="flex-1" onClick={() => setCurrentPage('home')} icon={ArrowLeft}>
          Voltar
        </Button>
        <Button variant="dark" size="lg" className="flex-[2]" onClick={() => sourceImage && setCurrentPage('config')} disabled={!sourceImage} icon={ArrowRight}>
          Continuar
        </Button>
      </div>
    </div>
  );

  const ConfigPage = () => (
    <div className="max-w-5xl mx-auto py-12 space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Configuração de Ângulos</h2>
          <p className="text-slate-500 text-lg">Personalize as instruções para cada uma das quatro perspectivas técnicas.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-slate-50">
            {sourceImage && <img src={`data:${sourceImage.mimeType};base64,${sourceImage.base64}`} className="w-full h-full object-cover" alt="Thumb" />}
          </div>
        </div>
      </div>

      <Alert type="info">Alterações são aplicadas apenas no ângulo especificado.</Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {angles.map((angle, idx) => (
          <AngleCard 
            key={idx}
            angle={angle.angle}
            label={angle.label}
            description={angle.description}
            onChange={(val) => updateAngleDescription(idx, val)}
            icon={ANGLE_ICONS[angle.angle as keyof typeof ANGLE_ICONS]}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-6 pt-10 border-t border-slate-100">
        <Button variant="outline" size="lg" className="flex-1" onClick={() => setCurrentPage('upload')} icon={ArrowLeft}>
          Trocar Imagem
        </Button>
        <Button variant="primary" size="lg" className="flex-[2]" onClick={startGeneration} icon={Sparkles}>
          GERAR IMAGENS
        </Button>
      </div>
    </div>
  );

  const ProcessingPage = () => (
    <div className="max-w-3xl mx-auto py-24 flex flex-col items-center animate-in fade-in zoom-in-95 duration-700">
      <div className="relative mb-12">
        <div className="w-40 h-40 border-8 border-slate-100 border-t-blue-600 rounded-full animate-spin shadow-xl shadow-blue-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
            <RotateCw className="w-10 h-10 text-blue-600 animate-pulse" />
          </div>
        </div>
      </div>
      
      <div className="text-center space-y-6 max-w-xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-slate-900 tracking-tight leading-tight">
          Gerando imagens com <span className="gradient-text">fidelidade total ao original</span>
        </h2>
        <p className="text-slate-400 text-lg">Reconstruindo geometria 3D para vistas ortogonais perfeitas.</p>
      </div>

      <div className="w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden divide-y divide-slate-50">
        {angles.map((angle, i) => (
          <div key={i} className={`px-8 py-6 flex items-center justify-between transition-colors ${i === currentIndex ? 'bg-blue-50/30' : ''}`}>
            <div className="flex items-center gap-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                i < currentIndex ? 'bg-emerald-100 text-emerald-600' : 
                i === currentIndex ? 'bg-blue-600 text-white' : 
                'bg-slate-50 text-slate-300'
              }`}>
                {i < currentIndex ? <Check className="w-6 h-6" /> : i === currentIndex ? <Loader2 className="w-6 h-6 animate-spin" /> : <Box className="w-6 h-6" />}
              </div>
              <h4 className={`font-bold ${i === currentIndex ? 'text-blue-600' : 'text-slate-900'}`}>{angle.angle}° – {angle.label}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ResultsPage = () => (
    <div className="max-w-7xl mx-auto py-12 space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-slate-100 pb-10">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Geração Concluída</h2>
          <p className="text-slate-500 text-lg">Suas vistas ortogonais estão prontas.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" size="lg" onClick={() => setCurrentPage('upload')} icon={RotateCw}>
            Criar novamente
          </Button>
          <Button variant="primary" size="lg" onClick={downloadAll} icon={Download}>
            Baixar todas
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {angles.map((angle, idx) => (
          <div key={idx} className="group relative flex flex-col space-y-4">
            <div 
              onClick={() => setSelectedAngle(angle)}
              className="aspect-square bg-slate-50 rounded-[2.5rem] border border-slate-200 overflow-hidden cursor-zoom-in relative group shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {angle.resultUrl ? (
                <>
                  <img src={angle.resultUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Result" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white">
                      <Maximize2 className="w-6 h-6" />
                    </div>
                  </div>
                </>
              ) : <div className="p-8 text-rose-500 text-center"><AlertCircle className="mx-auto w-12 h-12 mb-2" />Erro</div>}
            </div>
            <div className="flex items-center justify-between px-2">
              <h3 className="text-lg font-bold text-slate-900">{angle.angle}° {angle.label}</h3>
              <Button variant="outline" className="p-3 rounded-2xl" onClick={() => downloadOne(angle)} disabled={!angle.resultUrl}>
                <Download className="w-5 h-5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selectedAngle} onClose={() => setSelectedAngle(null)}>
        {selectedAngle && (
          <>
            <div className="flex-1 bg-slate-50 flex items-center justify-center p-8 border-r border-slate-100">
              <img src={selectedAngle.resultUrl} className="max-w-full max-h-[60vh] md:max-h-full object-contain rounded-2xl shadow-lg" alt="Zoom" />
            </div>
            <div className="w-full md:w-[320px] p-10 flex flex-col justify-between space-y-8 bg-white">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-slate-900">{selectedAngle.angle}° {selectedAngle.label}</h3>
                <div className="space-y-4 pt-6 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">Alterações Aplicadas</p>
                  <p className="p-4 bg-slate-50 rounded-2xl italic text-slate-500 text-sm">{selectedAngle.description || "Nenhuma alteração solicitada."}</p>
                </div>
              </div>
              <Button size="lg" onClick={() => downloadOne(selectedAngle)} icon={Download}>Baixar Imagem</Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );

  const HelpPage = () => (
    <div className="max-w-4xl mx-auto py-12 space-y-16 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-bold text-slate-900 tracking-tight">Guia de Ajuda</h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Tudo o que você precisa saber para criar blueprints perfeitos.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <section className="space-y-6">
          <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg"><Target className="w-8 h-8" /></div>
          <h3 className="text-2xl font-bold text-slate-900">O que são ângulos retos?</h3>
          <p className="text-slate-500 leading-relaxed">Perspectivas técnicas fundamentais (ortogonais) que mostram o objeto sem distorção de profundidade.</p>
        </section>
        <section className="space-y-6">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg"><ShieldCheck className="w-8 h-8" /></div>
          <h3 className="text-2xl font-bold text-slate-900">Garantia de Fidelidade</h3>
          <p className="text-slate-500 leading-relaxed">Cores, texturas e proporções são preservadas fielmente entre todas as vistas.</p>
        </section>
      </div>
      <section className="bg-slate-900 text-white p-12 rounded-[3rem] space-y-10">
        <h3 className="text-3xl font-bold">Alterações Permitidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-emerald-400 flex items-center gap-2"><CheckCircle2 /> Permitido</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Adição de pequenos detalhes</li>
              <li>Ajustes leves de pose</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-rose-400 flex items-center gap-2"><Ban /> Não Permitido</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Mudar cor principal</li>
              <li>Alterar proporções base</li>
            </ul>
          </div>
        </div>
      </section>
      <div className="flex justify-center gap-4">
        <Button size="lg" onClick={() => setCurrentPage('upload')}>Começar agora</Button>
        <Button variant="outline" size="lg" onClick={() => setCurrentPage('home')}>Voltar</Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfe]">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div onClick={() => setCurrentPage('home')} className="flex items-center gap-2 cursor-pointer">
            <div className="bg-blue-600 p-2 rounded-xl"><RotateCw className="text-white w-5 h-5" /></div>
            <h1 className="text-xl font-bold text-slate-900">Angle<span className="text-blue-600">View</span></h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Button variant="ghost" onClick={() => setCurrentPage('home')}>Home</Button>
            <Button variant="ghost" onClick={() => setCurrentPage('upload')}>Criar</Button>
            <Button variant="ghost" onClick={() => setCurrentPage('help')}>Ajuda</Button>
            <Button variant="dark" onClick={() => setCurrentPage('upload')}>COMEÇAR</Button>
          </nav>
        </div>
      </header>
      <main className="flex-1 px-6">{currentPage === 'home' && <Home />}{currentPage === 'upload' && <UploadPage />}{currentPage === 'config' && <ConfigPage />}{currentPage === 'processing' && <ProcessingPage />}{currentPage === 'results' && <ResultsPage />}{currentPage === 'help' && <HelpPage />}</main>
    </div>
  );
}
