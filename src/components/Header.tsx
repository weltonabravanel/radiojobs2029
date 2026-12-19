import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Radio, Heart, Clock, Globe, Menu, X,
  Sparkles, Smartphone, ExternalLink, ChevronDown,
  Instagram, Facebook, Youtube, MessageCircle,
  BarChart3, RefreshCw, Users, Search
} from 'lucide-react';
import { useRadio } from '../contexts/RadioContext';

interface RadioStatItem {
  id: string;
  name: string;
  country?: string;
  genre?: string;
  accesses: number;
  totalMinutes: number;
  avgMinutes: number;
}

const FALLBACK_RADIOS = [
  { id: 'fb-1', name: 'Rádio Jovem FM', country: 'Brasil', genre: 'Pop' },
  { id: 'fb-2', name: 'Transamérica Hits', country: 'Brasil', genre: 'Hits' },
  { id: 'fb-3', name: 'CBN Ao Vivo', country: 'Brasil', genre: 'Notícias' },
  { id: 'fb-4', name: 'Antena 1', country: 'Brasil', genre: 'Adulto' },
  { id: 'fb-5', name: 'Kiss FM', country: 'Brasil', genre: 'Rock' },
];

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const formatDuration = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours.toLocaleString('pt-BR')}h ${minutes}min`;
};

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [statsSearch, setStatsSearch] = useState('');
  const [sortBy, setSortBy] = useState<'accesses' | 'time'>('accesses');
  const [radioStats, setRadioStats] = useState<RadioStatItem[]>([]);

  const radioContext = useRadio() as {
    stations?: Array<{
      id?: string | number;
      stationuuid?: string;
      name?: string;
      country?: string;
      tags?: string;
      genre?: string;
    }>;
    radios?: Array<{
      id?: string | number;
      stationuuid?: string;
      name?: string;
      country?: string;
      tags?: string;
      genre?: string;
    }>;
    applyFilters?: (filters: unknown) => void;
  };

  const location = useLocation();

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const isActive = (path: string) => location.pathname === path;

  const generateFakeStats = () => {
    const rawList =
      (Array.isArray(radioContext?.stations) && radioContext.stations.length > 0
        ? radioContext.stations
        : Array.isArray(radioContext?.radios) && radioContext.radios.length > 0
          ? radioContext.radios
          : FALLBACK_RADIOS);

    const generated: RadioStatItem[] = rawList.map((item, idx) => {
      const accesses = randomInt(1000, 50000);
      const avgMinutes = randomInt(12, 95);
      const totalMinutes = accesses * avgMinutes;

      return {
        id: String(item.stationuuid ?? item.id ?? `radio-${idx}`),
        name: item.name || `Rádio ${idx + 1}`,
        country: item.country || 'Brasil',
        genre: item.genre || (item.tags ? item.tags.split(',')[0].trim() : 'Variado'),
        accesses,
        totalMinutes,
        avgMinutes,
      };
    });

    setRadioStats(generated);
  };

  const openStatsModal = () => {
    setMobileMenuOpen(false);
    setStatsSearch('');
    generateFakeStats();
    setStatsModalOpen(true);
  };

  useEffect(() => {
    if (!statsModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStatsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [statsModalOpen]);

  const filteredStats = useMemo(() => {
    const term = statsSearch.trim().toLowerCase();
    const list = term
      ? radioStats.filter(
          (r) =>
            r.name.toLowerCase().includes(term) ||
            (r.country && r.country.toLowerCase().includes(term)) ||
            (r.genre && r.genre.toLowerCase().includes(term))
        )
      : radioStats;

    return [...list].sort((a, b) =>
      sortBy === 'accesses' ? b.accesses - a.accesses : b.totalMinutes - a.totalMinutes
    );
  }, [radioStats, statsSearch, sortBy]);

  const summary = useMemo(() => {
    const totalAccesses = radioStats.reduce((acc, r) => acc + r.accesses, 0);
    const totalMinutes = radioStats.reduce((acc, r) => acc + r.totalMinutes, 0);
    const avgMinutes =
      radioStats.length > 0
        ? Math.round(radioStats.reduce((acc, r) => acc + r.avgMinutes, 0) / radioStats.length)
        : 0;

    return { totalAccesses, totalMinutes, avgMinutes };
  }, [radioStats]);

  const externalLinks = [
    { label: 'Notícias Music', url: 'https://g1.globo.com/musica/', icon: ExternalLink },
    { label: 'Top Paradas', url: 'https://www.billboard.com/charts/hot-100/', icon: Sparkles },
    { label: 'Podcast Parceiro', url: 'https://spotify.com', icon: Radio },
  ];

  const secondaryNavItems = [
    { to: '/browse', label: 'Pesquisar Rádios', icon: Globe },
    { to: '/favorites', label: 'Favoritos', icon: Heart },
    { to: '/countries', label: 'Países', icon: Globe },
  ];

  return (
    <>
      <header className="relative z-40 bg-[#0f172a] shadow-xl border-b border-white/5">
        <div className="hero-gradient">
          <div className="container mx-auto px-4 lg:px-6 py-4">
            <div className="flex items-center justify-between relative">
              {/* --- ESQUERDA: Logo --- */}
              <Link to="/" className="flex items-center space-x-4 group min-w-fit">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-white to-blue-100 p-3 rounded-2xl shadow-xl">
                    <Radio className="h-7 w-7 text-blue-600" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-2xl font-black text-white tracking-tighter">Rádio</span>
                    <span className="text-2xl font-black text-gradient bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent ml-1 tracking-tighter">
                      Jobs
                    </span>
                  </div>
                  <div className="text-[10px] uppercase text-blue-300 font-bold tracking-[0.2em] leading-none mt-1">
                    Sua música, seu mundo
                  </div>
                </div>
              </Link>

              {/* --- CENTRO: Navegação Principal Desktop --- */}
              <nav className="hidden xl:flex items-center bg-white/5 rounded-2xl px-2 p-1 border border-white/10 backdrop-blur-sm absolute left-[42%] -translate-x-1/2">
                <Link
                  to="/"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 text-sm ${
                    isActive('/')
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Radio size={16} />
                  <span>Início</span>
                </Link>

                <button
                  type="button"
                  onClick={openStatsModal}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 text-sm ${
                    statsModalOpen
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                      : 'text-amber-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <BarChart3 size={16} />
                  <span>Estatística</span>
                </button>

                {secondaryNavItems.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 text-sm ${
                      isActive(to)
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{label}</span>
                  </Link>
                ))}

                {/* Dropdown de Links Externos */}
                <div className="relative group">
                  <button
                    type="button"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-all text-sm"
                  >
                    <span>Mais</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      onMouseLeave={() => setDropdownOpen(false)}
                      className="absolute top-full left-0 mt-2 w-48 bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl p-2"
                    >
                      {externalLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-3 px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          <link.icon size={14} />
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </nav>

              {/* --- DIREITA: Ações e Apps (Desktop) --- */}
              <div className="hidden lg:flex items-center space-x-3 ml-auto">
                <div className="flex items-center space-x-2 mr-4 text-gray-400">
                  <a href="#" className="hover:text-pink-500 transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="hover:text-blue-500 transition-colors">
                    <Facebook size={18} />
                  </a>
                  <a href="#" className="hover:text-red-500 transition-colors">
                    <Youtube size={18} />
                  </a>
                </div>

                <div className="h-8 w-px bg-white/10 mx-2"></div>

                <a
                  href="https://apps.apple.com/us/app/triode-internet-radio/id1446513724"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl font-bold bg-white text-black hover:bg-gray-200 transition-all text-xs"
                >
                  <Smartphone size={14} />
                  <span>iOS</span>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.paqapaqa.radiomobi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl font-bold text-white border border-white/20 hover:bg-white/10 transition-all text-xs"
                >
                  <Sparkles size={14} />
                  <span>Android</span>
                </a>

                <a
                  href="https://wa.me/5531982845056?text=Quero%20adicionar%20minha%20R%C3%A1dio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-xl font-bold hover:scale-105 transition-all shadow-lg text-xs whitespace-nowrap flex items-center space-x-2"
                >
                  <MessageCircle size={14} />
                  <span>Anuncie sua Rádio</span>
                </a>
              </div>

              {/* --- MOBILE: Botão Menu --- */}
              <button
                type="button"
                className="lg:hidden bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/20 text-white ml-auto"
                onClick={toggleMobileMenu}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- MOBILE: Menu Dropdown --- */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/90 backdrop-blur-lg overflow-y-auto">
          <div className="min-h-screen p-4 flex flex-col">
            <div className="flex justify-between items-center mb-6 px-2">
              <span className="text-xl font-bold text-white">Menu Principal</span>
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="text-white bg-white/10 p-2 rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="space-y-2">
              <p className="text-[10px] uppercase font-bold text-gray-500 ml-4 mb-2 tracking-widest">
                Navegação
              </p>

              <Link
                to="/"
                className={`flex items-center space-x-4 p-4 rounded-2xl ${
                  isActive('/') ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-300'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Radio size={20} />
                <span className="font-semibold">Início</span>
              </Link>

              <button
                type="button"
                onClick={openStatsModal}
                className="w-full flex items-center space-x-4 p-4 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-200"
              >
                <BarChart3 size={20} />
                <span className="font-semibold">Estatística</span>
              </button>

              {secondaryNavItems.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center space-x-4 p-4 rounded-2xl ${
                    isActive(to) ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-300'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon size={20} />
                  <span className="font-semibold">{label}</span>
                </Link>
              ))}

              <p className="text-[10px] uppercase font-bold text-gray-500 ml-4 mt-6 mb-2 tracking-widest">
                Links Externos
              </p>
              <div className="grid grid-cols-1 gap-2">
                {externalLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 text-gray-300 border border-white/5"
                  >
                    <link.icon size={20} className="text-blue-400" />
                    <span className="font-semibold">{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10 mt-6">
                <a
                  href="https://wa.me/5531982845056"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 rounded-2xl bg-green-500 text-white font-bold w-full mb-4"
                >
                  <MessageCircle size={20} className="mr-2" />
                  Cadastrar Rádio
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://apps.apple.com/us/app/triode-internet-radio/id1446513724"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 p-4 rounded-2xl bg-white text-black font-bold"
                  >
                    <Smartphone size={18} />
                    <span>App iOS</span>
                  </a>

                  <a
                    href="https://play.google.com/store/apps/details?id=com.paqapaqa.radiomobi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 p-4 rounded-2xl bg-white/10 text-white font-bold border border-white/10"
                  >
                    <Sparkles size={18} />
                    <span>Android</span>
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* --- POPUP / MODAL: Estatística das Rádios --- */}
      {statsModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setStatsModalOpen(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[88vh] bg-[#0f172a] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabeçalho do Popup */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#131e36]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-300">
                  <BarChart3 size={22} />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight">
                    Estatística das Rádios
                  </h2>
                  <p className="text-xs text-slate-400">
                    Simulação aleatória (1.000 a 50.000 acessos por consulta)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={generateFakeStats}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <RefreshCw size={15} />
                  <span>Atualizar estatísticas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStatsModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                  aria-label="Fechar popup de estatísticas"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Resumo */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-5 py-4 border-b border-white/10 bg-[#0b1222]">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
                  <Users size={15} className="text-blue-400" />
                  <span>Total de Acessos</span>
                </div>
                <div className="text-xl font-black mt-1 text-white">
                  {summary.totalAccesses.toLocaleString('pt-BR')}
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
                  <Clock size={15} className="text-emerald-400" />
                  <span>Tempo Total Ouvido</span>
                </div>
                <div className="text-xl font-black mt-1 text-emerald-300">
                  {formatDuration(summary.totalMinutes)}
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
                  <Radio size={15} className="text-amber-400" />
                  <span>Rádios Consultadas / Média</span>
                </div>
                <div className="text-xl font-black mt-1 text-amber-300">
                  {radioStats.length} rádios · {summary.avgMinutes} min
                </div>
              </div>
            </div>

            {/* Busca e Ordenação */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-white/10">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={statsSearch}
                  onChange={(e) => setStatsSearch(e.target.value)}
                  placeholder="Filtrar rádio, país ou estilo..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSortBy('accesses')}
                  className={`px-3 py-2 rounded-xl font-bold border transition-colors ${
                    sortBy === 'accesses'
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Maior acesso
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('time')}
                  className={`px-3 py-2 rounded-xl font-bold border transition-colors ${
                    sortBy === 'time'
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Maior tempo ouvido
                </button>
              </div>
            </div>

            {/* Tabela */}
            <div className="overflow-y-auto flex-1 px-5 py-3">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="sticky top-0 bg-[#0f172a] text-slate-400 text-xs uppercase border-b border-white/10">
                  <tr>
                    <th className="py-2.5 pr-3">#</th>
                    <th className="py-2.5 px-3">Rádio</th>
                    <th className="py-2.5 px-3 hidden sm:table-cell">País / Estilo</th>
                    <th className="py-2.5 px-3 text-right">Acessos</th>
                    <th className="py-2.5 px-3 text-right">Tempo Ouvido</th>
                    <th className="py-2.5 pl-3 text-right hidden md:table-cell">Média/Ouvinte</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredStats.map((radio, index) => (
                    <tr key={radio.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 pr-3 font-bold text-slate-500">{index + 1}</td>
                      <td className="py-3 px-3 font-bold text-white">{radio.name}</td>
                      <td className="py-3 px-3 text-slate-400 hidden sm:table-cell">
                        {radio.country} · {radio.genre}
                      </td>
                      <td className="py-3 px-3 text-right font-extrabold text-blue-300">
                        {radio.accesses.toLocaleString('pt-BR')}
                      </td>
                      <td className="py-3 px-3 text-right font-semibold text-emerald-300">
                        {formatDuration(radio.totalMinutes)}
                      </td>
                      <td className="py-3 pl-3 text-right text-slate-300 hidden md:table-cell">
                        {radio.avgMinutes} min
                      </td>
                    </tr>
                  ))}
                  {filteredStats.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">
                        Nenhuma rádio encontrada para o filtro informado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;