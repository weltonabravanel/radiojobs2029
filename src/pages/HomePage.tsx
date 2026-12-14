import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radio,
  Heart,
  Globe,
  Headphones,
  TrendingUp,
  Star,
  X,
  Search,
  Disc,
  Music,
  MapPin,
  Play,
  Volume2,
} from 'lucide-react';
import StationList from '../components/StationList';
import { useRadio } from '../contexts/RadioContext';
import { fetchStations } from '../services/api';
import { RadioStation } from '../types/station';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Lista estática de dados das rádios (Stories)
const STORIES_DATA = [
  { name: 'Jovem Pan', logo: 'https://img.radios.com.br/radio/lg/radio13388_1757040203.jpg', url: 'https://jovempan.com.br' },
  { name: 'CBN', logo: 'https://s3.glbimg.com/v1/AUTH_3ec28e89a5754c7b937cbc7ade6b1ace/assets/common/cbn-1024x1024.svg', url: 'https://cbn.globoradio.globo.com' },
  { name: 'BandNews', logo: 'https://img.band.com.br/image/2025/03/28/lofo-ao-vivo-bandnews-91316_300x300.png', url: 'https://bandnewsfm.band.uol.com.br' },
  { name: 'Antena 1', logo: 'https://img.radios.com.br/radio/xl/radio9505_1574106966.jpg', url: 'https://antena1.com.br' },
  { name: 'Transamérica', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Rede_Transam%C3%A9rica_logo.png', url: 'https://transamerica.com.br' },
  { name: 'Massa FM', logo: 'https://radioamantes.com/wp-content/uploads/2019/09/massa-fm.jpg', url: 'https://massafm.com.br' },
  { name: 'Rádio Globo', logo: 'https://img.radios.com.br/radio/md/radio8817_1676300226.png', url: 'https://radioglobo.globo.com' },
  { name: 'Kiss FM', logo: 'https://kissfm.com.br/wp-content/uploads/2024/08/Madrugada_Kiss.png', url: 'https://kissfm.com.br' },
  { name: 'Kiis FM', logo: 'https://img.radios.com.br/radio/xl/radio72023_1702994214.jpeg', url: 'https://kiisfm.iheart.com/' },
  { name: 'Band FM', logo: 'https://upload.wikimedia.org/wikipedia/pt/1/1f/Logotipo_da_BandNews_FM.png', url: 'https://bandfm.band.uol.com.br' },
  { name: 'Clube FM', logo: 'https://yt3.googleusercontent.com/gAgCvOpnliRNhl7zfEVESJTnHt6ucQjxJDG7R-OAE78R6wz1IGbTEiln6gp4HpBdVU1S8EIAduc=s900-c-k-c0x00ffffff-no-rj', url: 'https://clubefm.com.br' },
  { name: 'Feliz FM', logo: 'https://tudoradio.com/img/uploads/radios/63ad97b8191c6.png', url: 'https://felizfm.fm' },
  { name: 'Nativa FM', logo: 'https://play-lh.googleusercontent.com/wjb4ogU4G9GC-ckpP0FwH-g8djFPPM1yCHedYBBIPruY3MmpAsR2xVa-kTZXLb4BmQ', url: 'https://nativa.fm' },
  { name: 'BH FM', logo: 'https://play-lh.googleusercontent.com/NtWriUQSnawi2s9DD9wvujyeFgYbVsn9buq_8VomcBSgIDR0iP2XPT-SuM7JynSW-c0', url: 'https://bhfm.com.br' },
  { name: 'Top FM', logo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/1/10/Logotipo_da_Top_FM.png/250px-Logotipo_da_Top_FM.png', url: 'https://topfm.com.br' },
  { name: 'Ótima FM', logo: 'https://img.radios.com.br/radio/lg/radio27258_1646778302.png', url: 'https://otimafm.com.br' },
  { name: 'Liberdade FM', logo: 'https://img.radios.com.br/radio/md/radio13590_1661519400.jpeg', url: 'https://www.radioliberdade.com.br/' },
  { name: 'Rádio Metropolitana', logo: 'https://img.radios.com.br/radio/lg/radio13900_1665067845.png', url: 'http://www.metropolitanafm.com.br/' },
  { name: 'Rádio Bom Sucesso', logo: 'https://img.radios.com.br/radio/md/radio10473_1574106832.jpg', url: 'https://radiobomsucesso.com.br/' },
  { name: 'Rádio Itatiaia', logo: 'https://img.radios.com.br/radio/lg/radio14_1646746883.jpeg', url: 'https://www.itatiaia.com.br/' },
  { name: 'Rádio Canção Nova', logo: 'https://img.radios.com.br/radio/lg/radio11125_1568051795.png', url: 'https://radio.cancaonova.com/' },
  { name: 'Rádio Inconfidência', logo: 'https://img.radios.com.br/radio/lg/radio139_1488725850.jpg', url: 'https://www.inconfidencia.com.br/' },
  { name: 'Rádio Jornal', logo: 'https://img.radios.com.br/radio/lg/radio13488_1558098324.jpg', url: 'https://radiojornal.com.br/' },
  { name: 'Rádio Gaúcha', logo: 'https://img.radios.com.br/radio/md/radio13176_1628168105.png', url: 'https://gauchazh.clicrbs.com.br/' },
  { name: 'Rádio Band FM ', logo: 'https://img.radios.com.br/radio/lg/radio10358_1526480428.jpg', url: 'https://www.band.com.br/band-fm/' },
  { name: 'Rádio Antena 1', logo: 'https://img.radios.com.br/radio/lg/radio15456_1758287813.jpg', url: 'https://www.antena1rio.com.br/' },
  { name: 'Rádio Clube', logo: 'https://img.radios.com.br/radio/lg/radio11839_1658250334.png', url: 'https://clube.fm/' },
  { name: 'Rádio FM O Dia', logo: 'https://img.radios.com.br/radio/lg/radio229211_1706128532.jpeg', url: 'https://macae.fmodia.com.br/' },
  { name: 'Super Rádio Tupi', logo: 'https://img.radios.com.br/radio/lg/radio14215_1732190432.png', url: 'https://www.tupi.fm/' },
  { name: 'Rádio Nativa', logo: 'https://img.radios.com.br/radio/lg/radio14040_1677589865.png', url: 'https://www.band.com.br/radios/nativa/sao-paulo' },
  { name: 'Rádio Kboing', logo: 'https://img.radios.com.br/radio/lg/radio29604_1653915617.jpg', url: ' https://www.kboingfm.com.br' },
  { name: 'Rádio Melodia', logo: 'https://img.radios.com.br/radio/lg/radio13848_1439401456.jpg', url: 'http://www.melodia.com.br/' },
  { name: 'Web Vintage Radio', logo: 'https://img.radios.com.br/radio/lg/radio61905_1558962314.jpg', url: 'https://www.sistemavintage.com/' },
];

// Lista de Nomes para busca (Tags Sugestivas)
const SUGGESTED_TAGS = [
  'Jovem Pan',
  'Antena 1',
  'Coca-Cola FM',
  'BandNews',
  'Alpha FM',
  'Nativa',
  'Mix FM',
  '89 Rock',
  'Nova Brasil',
  'Energia 97',
  'Transamérica',
  'CBN',
  'Metropolitana',
  'Disney',
  'Rádio Globo',
];

// Pool ampliado com 52 rádios para a seção "Tocando agora nas rádios" (Rotação automática a cada 25s exibindo 8 por vez)
const PLAYING_NOW_DATA = [
  {
    id: 1,
    song: 'Evidências',
    artist: 'Chitãozinho & Xororó',
    stationName: 'Nativa FM 95.3',
    searchQuery: 'Nativa',
    logo: 'https://play-lh.googleusercontent.com/wjb4ogU4G9GC-ckpP0FwH-g8djFPPM1yCHedYBBIPruY3MmpAsR2xVa-kTZXLb4BmQ',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 2,
    song: 'Flowers',
    artist: 'Miley Cyrus',
    stationName: 'Jovem Pan FM 100.9',
    searchQuery: 'Jovem Pan',
    logo: 'https://img.radios.com.br/radio/lg/radio13388_1757040203.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 3,
    song: 'Easy On Me',
    artist: 'Adele',
    stationName: 'Antena 1 94.7 FM',
    searchQuery: 'Antena 1',
    logo: 'https://img.radios.com.br/radio/xl/radio9505_1574106966.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 4,
    song: 'Tempo Perdido',
    artist: 'Legião Urbana',
    stationName: '89 FM A Rádio Rock',
    searchQuery: '89',
    logo: 'https://kissfm.com.br/wp-content/uploads/2024/08/Madrugada_Kiss.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 5,
    song: 'Leão',
    artist: 'Marília Mendonça',
    stationName: 'Liberdade FM 92.9',
    searchQuery: 'Liberdade',
    logo: 'https://img.radios.com.br/radio/md/radio13590_1661519400.jpeg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 6,
    song: 'Boate Azul',
    artist: 'Bruno & Marrone',
    stationName: 'Massa FM 92.9',
    searchQuery: 'Massa',
    logo: 'https://radioamantes.com/wp-content/uploads/2019/09/massa-fm.jpg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 7,
    song: 'Blinding Lights',
    artist: 'The Weeknd',
    stationName: 'Mix FM 106.3',
    searchQuery: 'Mix',
    logo: 'https://img.radios.com.br/radio/lg/radio13900_1665067845.png',
    timeAgo: 'Há 3 min',
  },
  {
    id: 8,
    song: 'Aquarela do Brasil',
    artist: 'Toquinho & Vinícius',
    stationName: 'NovaBrasil FM 89.7',
    searchQuery: 'Nova Brasil',
    logo: 'https://img.radios.com.br/radio/lg/radio139_1488725850.jpg',
    timeAgo: 'Há 3 min',
  },
  {
    id: 9,
    song: 'As It Was',
    artist: 'Harry Styles',
    stationName: 'Metropolitana FM 98.5',
    searchQuery: 'Metropolitana',
    logo: 'https://img.radios.com.br/radio/lg/radio13900_1665067845.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 10,
    song: 'Cheia de Manias',
    artist: 'Raça Negra',
    stationName: 'FM O Dia 100.5',
    searchQuery: 'FM O Dia',
    logo: 'https://img.radios.com.br/radio/lg/radio229211_1706128532.jpeg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 11,
    song: 'Jornal da Itatiaia',
    artist: 'Notícias & Esportes ao Vivo',
    stationName: 'Rádio Itatiaia 95.7',
    searchQuery: 'Itatiaia',
    logo: 'https://img.radios.com.br/radio/lg/radio14_1646746883.jpeg',
    timeAgo: 'Ao vivo',
  },
  {
    id: 12,
    song: 'Espresso',
    artist: 'Sabrina Carpenter',
    stationName: 'BH FM 102.1',
    searchQuery: 'BH FM',
    logo: 'https://play-lh.googleusercontent.com/NtWriUQSnawi2s9DD9wvujyeFgYbVsn9buq_8VomcBSgIDR0iP2XPT-SuM7JynSW-c0',
    timeAgo: 'Há 1 min',
  },
  {
    id: 13,
    song: 'Enter Sandman',
    artist: 'Metallica',
    stationName: 'Kiss FM 92.5',
    searchQuery: 'Kiss FM',
    logo: 'https://kissfm.com.br/wp-content/uploads/2024/08/Madrugada_Kiss.png',
    timeAgo: 'Há 2 min',
  },
  {
    id: 14,
    song: 'Dormi na Praça',
    artist: 'Bruno & Marrone',
    stationName: 'Clube FM 105.5',
    searchQuery: 'Clube FM',
    logo: 'https://yt3.googleusercontent.com/gAgCvOpnliRNhl7zfEVESJTnHt6ucQjxJDG7R-OAE78R6wz1IGbTEiln6gp4HpBdVU1S8EIAduc=s900-c-k-c0x00ffffff-no-rj',
    timeAgo: 'Há 2 min',
  },
  {
    id: 15,
    song: 'Deixa Tudo Como Tá',
    artist: 'Thiaguinho',
    stationName: 'Band FM 96.1',
    searchQuery: 'Band FM',
    logo: 'https://img.radios.com.br/radio/lg/radio10358_1526480428.jpg',
    timeAgo: 'Há 3 min',
  },
  {
    id: 16,
    song: 'Die With A Smile',
    artist: 'Lady Gaga & Bruno Mars',
    stationName: 'Transamérica 100.1',
    searchQuery: 'Transamérica',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Rede_Transam%C3%A9rica_logo.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 17,
    song: 'Jornal da CBN',
    artist: 'Informação e Análise ao Vivo',
    stationName: 'CBN 90.5 FM',
    searchQuery: 'CBN',
    logo: 'https://s3.glbimg.com/v1/AUTH_3ec28e89a5754c7b937cbc7ade6b1ace/assets/common/cbn-1024x1024.svg',
    timeAgo: 'Ao vivo',
  },
  {
    id: 18,
    song: 'BandNews No Meio do Dia',
    artist: 'Notícias em Tempo Real',
    stationName: 'BandNews FM 96.9',
    searchQuery: 'BandNews',
    logo: 'https://img.band.com.br/image/2025/03/28/lofo-ao-vivo-bandnews-91316_300x300.png',
    timeAgo: 'Ao vivo',
  },
  {
    id: 19,
    song: 'Show do Antônio Carlos',
    artist: 'Variedades & Jornalismo',
    stationName: 'Super Rádio Tupi 96.5',
    searchQuery: 'Tupi',
    logo: 'https://img.radios.com.br/radio/lg/radio14215_1732190432.png',
    timeAgo: 'Ao vivo',
  },
  {
    id: 20,
    song: 'Sala de Redação',
    artist: 'Debate Esportivo & Notícias',
    stationName: 'Rádio Gaúcha 93.7',
    searchQuery: 'Gaúcha',
    logo: 'https://img.radios.com.br/radio/md/radio13176_1628168105.png',
    timeAgo: 'Ao vivo',
  },
  {
    id: 21,
    song: 'Nosso Santo Bateu',
    artist: 'Matheus & Kauan',
    stationName: 'Ótima FM 90.3',
    searchQuery: 'Ótima',
    logo: 'https://img.radios.com.br/radio/lg/radio27258_1646778302.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 22,
    song: 'Fio de Cabelo',
    artist: 'Chitãozinho & Xororó',
    stationName: 'Top FM 104.1',
    searchQuery: 'Top FM',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/1/10/Logotipo_da_Top_FM.png/250px-Logotipo_da_Top_FM.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 23,
    song: 'Porque Ele Vive',
    artist: 'Harpa Cristã',
    stationName: 'Rádio Melodia 97.5',
    searchQuery: 'Melodia',
    logo: 'https://img.radios.com.br/radio/lg/radio13848_1439401456.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 24,
    song: 'Bondade de Deus',
    artist: 'Isaías Saad',
    stationName: 'Feliz FM 92.9',
    searchQuery: 'Feliz FM',
    logo: 'https://tudoradio.com/img/uploads/radios/63ad97b8191c6.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 25,
    song: 'Sonda-me, Usa-me',
    artist: 'Aline Barros',
    stationName: 'Rádio Canção Nova',
    searchQuery: 'Canção Nova',
    logo: 'https://img.radios.com.br/radio/lg/radio11125_1568051795.png',
    timeAgo: 'Há 2 min',
  },
  {
    id: 26,
    song: 'Levitating',
    artist: 'Dua Lipa',
    stationName: 'Rádio Globo 98.1',
    searchQuery: 'Rádio Globo',
    logo: 'https://img.radios.com.br/radio/md/radio8817_1676300226.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 27,
    song: 'Every Breath You Take',
    artist: 'The Police',
    stationName: 'Alpha FM 101.7',
    searchQuery: 'Alpha FM',
    logo: 'https://img.radios.com.br/radio/xl/radio9505_1574106966.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 28,
    song: 'Titanium',
    artist: 'David Guetta ft. Sia',
    stationName: 'Energia 97 FM',
    searchQuery: 'Energia 97',
    logo: 'https://img.radios.com.br/radio/lg/radio29604_1653915617.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 29,
    song: 'Anti-Hero',
    artist: 'Taylor Swift',
    stationName: 'Rádio Disney 91.3',
    searchQuery: 'Disney',
    logo: 'https://img.radios.com.br/radio/lg/radio13388_1757040203.jpg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 30,
    song: 'Cruel Summer',
    artist: 'Taylor Swift',
    stationName: 'KIIS FM 102.7',
    searchQuery: 'KIIS',
    logo: 'https://img.radios.com.br/radio/xl/radio72023_1702994214.jpeg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 31,
    song: 'Birds of a Feather',
    artist: 'Billie Eilish',
    stationName: 'Rádio Kboing FM',
    searchQuery: 'Kboing',
    logo: 'https://img.radios.com.br/radio/lg/radio29604_1653915617.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 32,
    song: 'Hotel California',
    artist: 'Eagles',
    stationName: 'Web Vintage Radio',
    searchQuery: 'Vintage',
    logo: 'https://img.radios.com.br/radio/lg/radio61905_1558962314.jpg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 33,
    song: 'Notícias do Nordeste',
    artist: 'Jornalismo ao Vivo',
    stationName: 'Rádio Jornal 90.3',
    searchQuery: 'Rádio Jornal',
    logo: 'https://img.radios.com.br/radio/lg/radio13488_1558098324.jpg',
    timeAgo: 'Ao vivo',
  },
  {
    id: 34,
    song: 'Clube da Esquina Nº 2',
    artist: 'Milton Nascimento & Lô Borges',
    stationName: 'Rádio Inconfidência',
    searchQuery: 'Inconfidência',
    logo: 'https://img.radios.com.br/radio/lg/radio139_1488725850.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 35,
    song: 'Propaganda',
    artist: 'Jorge & Mateus',
    stationName: 'Rádio Bom Sucesso',
    searchQuery: 'Bom Sucesso',
    logo: 'https://img.radios.com.br/radio/md/radio10473_1574106832.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 36,
    song: 'Erro Gostoso',
    artist: 'Simone Mendes',
    stationName: 'Rádio Clube 99.3',
    searchQuery: 'Clube',
    logo: 'https://img.radios.com.br/radio/lg/radio11839_1658250334.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 37,
    song: 'Careless Whisper',
    artist: 'George Michael',
    stationName: 'Antena 1 Rio 103.7',
    searchQuery: 'Antena 1',
    logo: 'https://img.radios.com.br/radio/lg/radio15456_1758287813.jpg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 38,
    song: 'Shape of You',
    artist: 'Ed Sheeran',
    stationName: 'Coca-Cola FM',
    searchQuery: 'Coca-Cola',
    logo: 'https://img.radios.com.br/radio/lg/radio13900_1665067845.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 39,
    song: 'Haja Colírio',
    artist: 'Guilherme & Benuto',
    stationName: 'Rádio Nativa SP',
    searchQuery: 'Nativa',
    logo: 'https://img.radios.com.br/radio/lg/radio14040_1677589865.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 40,
    song: 'Ta Rocheda',
    artist: 'Os Barões da Pisadinha',
    stationName: 'Rádio Verdes Mares',
    searchQuery: 'Verdes Mares',
    logo: 'https://img.radios.com.br/radio/lg/radio13488_1558098324.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 41,
    song: 'Sweet Child O Mine',
    artist: 'Guns N Roses',
    stationName: 'Mundo Livre FM 93.9',
    searchQuery: 'Mundo Livre',
    logo: 'https://kissfm.com.br/wp-content/uploads/2024/08/Madrugada_Kiss.png',
    timeAgo: 'Há 2 min',
  },
  {
    id: 42,
    song: 'Garota de Ipanema',
    artist: 'Tom Jobim & Vinícius',
    stationName: 'JB FM 99.9',
    searchQuery: 'JB FM',
    logo: 'https://img.radios.com.br/radio/xl/radio9505_1574106966.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 43,
    song: 'Pé na Areia',
    artist: 'Diogo Nogueira',
    stationName: 'Rádio Mania Brasil',
    searchQuery: 'Mania',
    logo: 'https://img.radios.com.br/radio/lg/radio229211_1706128532.jpeg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 44,
    song: 'Infiel',
    artist: 'Marília Mendonça',
    stationName: 'Rádio Terra FM',
    searchQuery: 'Terra',
    logo: 'https://radioamantes.com/wp-content/uploads/2019/09/massa-fm.jpg',
    timeAgo: 'Há 2 min',
  },
  {
    id: 45,
    song: 'Smells Like Teen Spirit',
    artist: 'Nirvana',
    stationName: 'Rádio Cidade 102.9',
    searchQuery: 'Cidade',
    logo: 'https://kissfm.com.br/wp-content/uploads/2024/08/Madrugada_Kiss.png',
    timeAgo: 'Há 3 min',
  },
  {
    id: 46,
    song: 'Don’t Start Now',
    artist: 'Dua Lipa',
    stationName: '98 FM Belo Horizonte',
    searchQuery: '98 FM',
    logo: 'https://play-lh.googleusercontent.com/NtWriUQSnawi2s9DD9wvujyeFgYbVsn9buq_8VomcBSgIDR0iP2XPT-SuM7JynSW-c0',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 47,
    song: 'Ai Se Eu Te Pego',
    artist: 'Michel Teló',
    stationName: 'Rádio Paiquerê FM',
    searchQuery: 'Paiquerê',
    logo: 'https://img.radios.com.br/radio/lg/radio27258_1646778302.png',
    timeAgo: 'Há 2 min',
  },
  {
    id: 48,
    song: 'Sozinho',
    artist: 'Caetano Veloso',
    stationName: 'Eldorado FM 107.3',
    searchQuery: 'Eldorado',
    logo: 'https://img.radios.com.br/radio/lg/radio139_1488725850.jpg',
    timeAgo: 'Há 1 min',
  },
  {
    id: 49,
    song: 'LUGAR SECRETO',
    artist: 'Gabriela Rocha',
    stationName: '93 FM Gospel',
    searchQuery: '93 FM',
    logo: 'https://tudoradio.com/img/uploads/radios/63ad97b8191c6.png',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 50,
    song: 'Fulminante',
    artist: 'Mumuzinho',
    stationName: 'Rádio Alvorada FM',
    searchQuery: 'Alvorada',
    logo: 'https://img.radios.com.br/radio/md/radio8817_1676300226.png',
    timeAgo: 'Há 1 min',
  },
  {
    id: 51,
    song: 'Lose Control',
    artist: 'Teddy Swims',
    stationName: 'Atlântida FM 94.3',
    searchQuery: 'Atlântida',
    logo: 'https://img.radios.com.br/radio/lg/radio13388_1757040203.jpg',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 52,
    song: 'Sinônimos',
    artist: 'Chitãozinho & Xororó',
    stationName: 'Rádio Viola FM',
    searchQuery: 'Viola',
    logo: 'https://img.radios.com.br/radio/md/radio13590_1661519400.jpeg',
    timeAgo: 'Há 2 min',
  },
];

// Dados para "Explore por gênero"
const GENRES_DATA = [
  { id: 'sertanejo', name: 'Sertanejo', tag: 'sertanejo', count: '1.420+ rádios', accent: 'from-green-600 to-emerald-700' },
  { id: 'pop', name: 'Pop & Hits', tag: 'pop', count: '980+ rádios', accent: 'from-yellow-500 to-amber-600' },
  { id: 'gospel', name: 'Gospel / Católica', tag: 'gospel', count: '1.150+ rádios', accent: 'from-blue-600 to-indigo-700' },
  { id: 'noticias', name: 'Notícias & Esportes', tag: 'news', count: '640+ rádios', accent: 'from-emerald-700 to-teal-800' },
  { id: 'rock', name: 'Rock & Clássicos', tag: 'rock', count: '530+ rádios', accent: 'from-gray-800 to-gray-950' },
  { id: 'mpb', name: 'MPB & Samba', tag: 'mpb', count: '490+ rádios', accent: 'from-green-500 to-yellow-500' },
  { id: 'forro', name: 'Forró & Piseiro', tag: 'forro', count: '710+ rádios', accent: 'from-amber-500 to-orange-600' },
  { id: 'flashback', name: 'Flashback / Anos 80', tag: '80s', count: '430+ rádios', accent: 'from-red-500 to-rose-700' },
  { id: 'eletronica', name: 'Eletrônica & Dance', tag: 'dance', count: '390+ rádios', accent: 'from-teal-500 to-cyan-700' },
  { id: 'pagode', name: 'Pagode & Axé', tag: 'pagode', count: '360+ rádios', accent: 'from-yellow-600 to-green-600' },
  { id: 'adulto', name: 'Adulto Contemporâneo', tag: 'adult contemporary', count: '310+ rádios', accent: 'from-slate-700 to-slate-900' },
  { id: 'ecletica', name: 'Eclética / Variedades', tag: 'hits', count: '1.890+ rádios', accent: 'from-green-600 to-green-800' },
];

// Lista completa dos 27 Estados Brasileiros (UFs) para a seção "Rádios por estado"
const BRAZIL_STATES = [
  { uf: 'AC', name: 'Acre', query: 'Acre' },
  { uf: 'AL', name: 'Alagoas', query: 'Alagoas' },
  { uf: 'AP', name: 'Amapá', query: 'Amapa' },
  { uf: 'AM', name: 'Amazonas', query: 'Amazonas' },
  { uf: 'BA', name: 'Bahia', query: 'Bahia' },
  { uf: 'CE', name: 'Ceará', query: 'Ceara' },
  { uf: 'DF', name: 'Distrito Federal', query: 'Distrito Federal' },
  { uf: 'ES', name: 'Espírito Santo', query: 'Espirito Santo' },
  { uf: 'GO', name: 'Goiás', query: 'Goias' },
  { uf: 'MA', name: 'Maranhão', query: 'Maranhao' },
  { uf: 'MT', name: 'Mato Grosso', query: 'Mato Grosso' },
  { uf: 'MS', name: 'Mato Grosso do Sul', query: 'Mato Grosso do Sul' },
  { uf: 'MG', name: 'Minas Gerais', query: 'Minas Gerais' },
  { uf: 'PA', name: 'Pará', query: 'Para' },
  { uf: 'PB', name: 'Paraíba', query: 'Paraiba' },
  { uf: 'PR', name: 'Paraná', query: 'Parana' },
  { uf: 'PE', name: 'Pernambuco', query: 'Pernambuco' },
  { uf: 'PI', name: 'Piauí', query: 'Piaui' },
  { uf: 'RJ', name: 'Rio de Janeiro', query: 'Rio de Janeiro' },
  { uf: 'RN', name: 'Rio Grande do Norte', query: 'Rio Grande do Norte' },
  { uf: 'RS', name: 'Rio Grande do Sul', query: 'Rio Grande do Sul' },
  { uf: 'RO', name: 'Rondônia', query: 'Rondonia' },
  { uf: 'RR', name: 'Roraima', query: 'Roraima' },
  { uf: 'SC', name: 'Santa Catarina', query: 'Santa Catarina' },
  { uf: 'SP', name: 'São Paulo', query: 'Sao Paulo' },
  { uf: 'SE', name: 'Sergipe', query: 'Sergipe' },
  { uf: 'TO', name: 'Tocantins', query: 'Tocantins' },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { stations, isLoading, error, recentlyPlayed, playStation } = useRadio() as any;

  // States principais
  const [popularStations, setPopularStations] = useState<RadioStation[]>([]);
  const [featuredStations, setFeaturedStations] = useState<RadioStation[]>([]);
  const [brazilStations, setBrazilStations] = useState<RadioStation[]>([]);

  // State para os Stories aleatórios
  const [stories, setStories] = useState(STORIES_DATA);

  // State para "Tocando agora nas rádios" (Sempre exibe exatamente 8 rádios por vez)
  const [playingNowList, setPlayingNowList] = useState(() =>
    [...PLAYING_NOW_DATA].sort(() => Math.random() - 0.5).slice(0, 8)
  );
  const [isRefreshingPlayingNow, setIsRefreshingPlayingNow] = useState(false);

  // Loadings
  const [loadingPopular, setLoadingPopular] = useState(false);
  const [loadingBrazil, setLoadingBrazil] = useState(false);

  // States para busca por Tags (Topo)
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [tagStations, setTagStations] = useState<RadioStation[]>([]);
  const [loadingTag, setLoadingTag] = useState(false);

  // States para busca por Gênero ("Explore por gênero")
  const [selectedGenre, setSelectedGenre] = useState<{ name: string; tag: string } | null>(null);
  const [genreStations, setGenreStations] = useState<RadioStation[]>([]);
  const [loadingGenre, setLoadingGenre] = useState(false);

  // States para busca por Estado ("Rádios por estado")
  const [selectedState, setSelectedState] = useState<{ uf: string; name: string; query: string } | null>(null);
  const [stateStations, setStateStations] = useState<RadioStation[]>([]);
  const [loadingState, setLoadingState] = useState(false);
  const [stateFilterText, setStateFilterText] = useState('');

  // Atualização automática de "Tocando agora nas rádios" a cada 25 segundos (8 rádios diferentes a cada ciclo)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRefreshingPlayingNow(true);

      setTimeout(() => {
        setPlayingNowList((prevList) => {
          const prevIds = new Set(prevList.map((item) => item.id));
          // Filtra para pegar novas rádios do pool de 52 emissoras que não estavam na tela
          const differentStations = PLAYING_NOW_DATA.filter((item) => !prevIds.has(item.id));
          const pool = differentStations.length >= 8 ? differentStations : PLAYING_NOW_DATA;

          return [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
        });
        setIsRefreshingPlayingNow(false);
      }, 250);
    }, 25000); // 25 segundos

    return () => clearInterval(interval);
  }, []);

  // Função para limpar a busca de Tags
  const clearTagSearch = () => {
    setSelectedTag(null);
    setTagStations([]);
  };

  // Função para lidar com clique na Tag (Busca por NOME + PAÍS: Brasil)
  const handleTagClick = async (tagName: string) => {
    if (selectedTag === tagName) {
      clearTagSearch();
      return;
    }

    setSelectedTag(tagName);
    setLoadingTag(true);
    setTagStations([]);

    try {
      const data = await fetchStations(
        {
          name: tagName,
          country: 'Brazil',
        },
        24
      );
      setTagStations(data);
    } catch (err) {
      console.error(`Erro ao buscar rádio ${tagName} no Brasil:`, err);
    } finally {
      setLoadingTag(false);
    }
  };

  // Função para lidar com clique em "Tocando agora nas rádios"
  const handlePlayNowClick = async (item: typeof PLAYING_NOW_DATA[0]) => {
    try {
      const results = await fetchStations({ name: item.searchQuery, country: 'Brazil' }, 5);
      if (results && results.length > 0 && typeof playStation === 'function') {
        playStation(results[0]);
      } else {
        handleTagClick(item.searchQuery);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Erro ao sintonizar rádio:', err);
    }
  };

  // Função para lidar com clique em "Explore por gênero"
  const handleGenreClick = async (genre: { name: string; tag: string }) => {
    if (selectedGenre?.tag === genre.tag) {
      setSelectedGenre(null);
      setGenreStations([]);
      return;
    }

    setSelectedGenre(genre);
    setLoadingGenre(true);
    setGenreStations([]);

    try {
      const data = await fetchStations(
        {
          tag: genre.tag,
          country: 'Brazil',
        },
        24
      );
      setGenreStations(data);
    } catch (err) {
      console.error(`Erro ao buscar gênero ${genre.name}:`, err);
    } finally {
      setLoadingGenre(false);
    }
  };

  // Função para lidar com clique em "Rádios por estado"
  const handleStateClick = async (stateObj: { uf: string; name: string; query: string }) => {
    if (selectedState?.uf === stateObj.uf) {
      setSelectedState(null);
      setStateStations([]);
      return;
    }

    setSelectedState(stateObj);
    setLoadingState(true);
    setStateStations([]);

    try {
      const data = await fetchStations(
        {
          state: stateObj.query,
          country: 'Brazil',
        },
        36
      );
      setStateStations(data);
    } catch (err) {
      console.error(`Erro ao buscar rádios do estado ${stateObj.name}:`, err);
    } finally {
      setLoadingState(false);
    }
  };

  // Filtro rápido de estados no input da seção "Rádios por estado"
  const filteredStates = BRAZIL_STATES.filter(
    (st) =>
      st.name.toLowerCase().includes(stateFilterText.toLowerCase()) ||
      st.uf.toLowerCase().includes(stateFilterText.toLowerCase())
  );

  useEffect(() => {
    document.title = 'Rádio BR - Ouça rádios brasileiras';

    const shuffledStories = [...STORIES_DATA].sort(() => Math.random() - 0.5);
    setStories(shuffledStories);

    const CACHE_TTL = 1000 * 60 * 10;

    const getFromCache = (key: string) => {
      const cached = localStorage.getItem(key);
      if (!cached) return null;

      const parsed = JSON.parse(cached);
      const isValid = Date.now() - parsed.timestamp < CACHE_TTL;
      return isValid ? parsed.data : null;
    };

    const saveToCache = (key: string, data: any) => {
      localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
    };

    const loadStations = async () => {
      setLoadingPopular(true);
      try {
        const cached = getFromCache('popularStations');
        if (cached && cached.length > 0) {
          setPopularStations(cached.slice(0, 24));
          const featured = [...cached].sort(() => Math.random() - 0.5);
          setFeaturedStations(featured.slice(0, 24));
        } else {
          const data = await fetchStations({}, 24);
          const shuffled = [...data].sort(() => Math.random() - 0.5);
          setPopularStations(shuffled);

          const featured = [...data].sort(() => Math.random() - 0.5);
          setFeaturedStations(featured);

          saveToCache('popularStations', data);
        }
      } catch (err) {
        console.error('Erro ao carregar estações:', err);
      } finally {
        setLoadingPopular(false);
      }
    };

    const loadBrazilStations = async () => {
      setLoadingBrazil(true);
      try {
        const cached = getFromCache('brazilStations');
        if (cached && cached.length > 0) {
          setBrazilStations(cached.slice(0, 96));
        } else {
          const data = await fetchStations({ country: 'Brazil' }, 96);
          const shuffled = [...data].sort(() => Math.random() - 0.5);
          setBrazilStations(shuffled);
          saveToCache('brazilStations', shuffled);
        }
      } catch (err) {
        console.error('Erro ao carregar rádios do Brasil:', err);
      } finally {
        setLoadingBrazil(false);
      }
    };

    loadStations();
    loadBrazilStations();
  }, []);

  return (
    <div className="flex flex-col pb-20">
      {/* 1. TAGS SUGESTIVAS DE RÁDIOS (Somente nomes das rádios) */}
      <section className="w-full max-w-[1515px] mx-auto px-4 mb-2 md:mb-6 relative z-30 -mt-10 md:-mt-20">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
          {SUGGESTED_TAGS.map((tag, index) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={index}
                onClick={() => handleTagClick(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shadow-sm active:scale-95
                  ${
                    isActive
                      ? 'bg-green-600 text-white border border-green-700 shadow-md'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-green-500 hover:text-green-700 hover:bg-green-50'
                  }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. SEÇÃO DE RESULTADOS DA BUSCA POR NOME (TAG) */}
      {selectedTag && (
        <section className="w-full max-w-[1515px] mx-auto px-4 mb-8 animate-fade-in relative z-30">
          <div className="flex items-center justify-between mb-4 bg-green-50 p-4 rounded-xl border border-green-100">
            <h2 className="text-xl font-bold flex items-center text-gray-900">
              <Search className="text-green-600 mr-2 w-5 h-5" />
              Buscando no Brasil: <span className="text-green-700 ml-1">"{selectedTag}"</span>
            </h2>
            <button
              onClick={clearTagSearch}
              className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-red-500 transition-colors bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm"
            >
              <X size={16} /> Limpar
            </button>
          </div>

          <StationList
            stations={tagStations}
            isLoading={loadingTag}
            emptyMessage={`Nenhuma rádio brasileira encontrada com o nome "${selectedTag}".`}
          />
        </section>
      )}

      {/* 3. HERO BRASILEIRO */}
      <section className="w-full max-w-[1515px] mx-auto relative rounded-3xl overflow-hidden shadow-xl text-white aspect-[16/7] sm:aspect-[16/6] md:aspect-[16/5] mt-4 z-10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={true}
          className="h-full w-full"
        >
          {[
            {
              href: 'https://otimafm.com.br/',
              img: 'https://radiojobs.com.br/otima.png',
              alt: 'Música e Entretenimento',
              title: 'Se tá na Ótima tá bom demais',
              text: 'Músicas de qualidade sertanejas Brasileiras ',
            },
            {
              href: 'https://98fm.com.br/',
              img: 'https://radiojobs.com.br/98.png',
              alt: 'Música e som',
              title: 'So musica boa',
              text: 'Músicas de qualidade Brasileiras ',
            },
            {
              href: 'https://apple.com.br',
              img: 'https://radiojobs.com.br/jobs.png',
              alt: 'Música e tecnologia',
              title: 'Onde a Tradição Encontra o Futuro',
              text: 'A rádio brasileira se reinventa com tecnologia, mantendo viva a conexão entre voz, música e sentimento.',
            },
            {
              href: 'https://www.itatiaia.com.br/',
              img: 'https://radiojobs.com.br/itatiaia2026.png',
              alt: 'Notícias e Informação',
              title: 'A Rádio que da nóticia',
              text: 'E notícia de tudo ao vivo 24 horas rádio Itatiaia.',
            },
            {
              href: 'https://massa.com.br/fm/',
              img: 'https://radiojobs.com.br/massafm.png',
              alt: 'Muita musica boa',
              title: 'Todas as músicas que você quer',
              text: 'Notícias esportes e novidades.',
            },
            {
              href: 'https://radiodisney.com.br/',
              img: 'https://radiojobs.com.br/disneycamarote.png',
              alt: ' Música boa e divertidade',
              title: 'músicas que você quer',
              text: 'Notícias e novidades.',
            },
            {
              href: 'https://www.radiojobs.com.br/',
              img: 'https://radiojobs.com.br/jobs.jpeg',
              alt: 'Faça Sua Doação',
              title: 'Ajude com apenas 10,00 Reais',
              text: 'Toda ajuda e importante.',
            },
            {
              href: 'https://kiisfm.iheart.com/',
              img: 'https://radiojobs.com.br/kissfm.png',
              alt: 'Músicas Internacionais',
              title: 'Só as Melhores internacionais',
              text: '102.7 KIIS FM.',
            },
            {
              href: 'https://radiojobs.com.br/qrcodebonus.jpeg',
              img: 'https://radiojobs.com.br/qrcodebonus.jpeg',
              alt: 'Scaneie o QR Code',
              title: 'Sua doação e Importante',
              text: 'Doe Apenas 10,00 Reais.',
            },
          ].map((slide, index) => (
            <SwiperSlide key={index}>
              <a
                href={slide.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative h-full w-full"
              >
                <img
                  src={slide.img}
                  alt={slide.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="relative z-10 px-6 py-10 sm:px-8 sm:py-12 md:p-12 flex flex-col justify-center h-full bg-black/50">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold drop-shadow-xl">{slide.title}</h2>
                  <p className="mt-4 text-base sm:text-lg md:text-xl max-w-xl text-white/90 drop-shadow-md">
                    {slide.text}
                  </p>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* 4. STORIES DE RÁDIOS */}
      <section className="px-2 mt-8 mb-8 relative z-20">
        {/* Container Desktop */}
        <div className="hidden md:flex gap-3 md:gap-5 overflow-hidden justify-center">
          {stories.map((station, idx) => (
            <a
              key={idx}
              href={station.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center cursor-pointer hover:scale-105 transition-transform duration-200 
                ${idx >= 14 ? 'hidden' : ''}`}
            >
              <div className="w-20 h-20 rounded-full border-4 border-yellow-400 overflow-hidden shadow-md flex-shrink-0">
                <img src={station.logo} alt={station.name} className="object-cover w-full h-full" />
              </div>
              <span className="text-sm text-gray-700 mt-2 text-center w-[80px] truncate block">
                {station.name}
              </span>
            </a>
          ))}
        </div>

        {/* Container Mobile (Scrollable) */}
        <div className="md:hidden flex gap-3 overflow-x-auto scrollbar-hide pb-4 snap-x">
          {stories.map((station, idx) => (
            <a
              key={idx}
              href={station.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform duration-200 snap-start"
            >
              <div className="w-14 h-14 rounded-full border-[3px] border-yellow-400 overflow-hidden shadow-md flex-shrink-0">
                <img src={station.logo} alt={station.name} className="object-cover w-full h-full" />
              </div>
              <span className="text-xs text-gray-700 mt-1.5 text-center w-[60px] truncate block">
                {station.name}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="hidden md:grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 px-4 mb-10">
        {[
          { icon: <Radio size={30} className="md:w-9 md:h-9 text-green-600" />, title: 'Rádios para todos', text: 'Milhares de estações do Brasil e do mundo à sua disposição.' },
          { icon: <Headphones size={30} className="md:w-9 md:h-9 text-yellow-600" />, title: 'Fácil de usar', text: 'Clique, escute e curta sua estação preferida, sem complicações.' },
          { icon: <Heart size={30} className="md:w-9 md:h-9 text-red-500" />, title: 'Favoritas salvas', text: 'Guarde suas rádios preferidas para ouvir sempre que quiser.' },
          { icon: <Globe size={30} className="md:w-9 md:h-9 text-blue-500" />, title: 'Cobertura global', text: 'Além do Brasil, explore estações de todo o planeta.' },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 md:p-6 shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 flex md:block items-center md:items-start gap-4"
          >
            <div className="md:mb-4 flex-shrink-0">{item.icon}</div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">{item.title}</h3>
              <p className="text-sm md:text-base text-gray-600 leading-snug">{item.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 1: TOCANDO AGORA NAS RÁDIOS (Exibe 8 rádios e atualiza a cada 25s) */}
      {/* ===================================================================== */}
      <section className="w-full max-w-[1515px] mx-auto px-4 mb-12">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl bg-green-100 text-green-600">
              <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
              </span>
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                Tocando agora nas rádios
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200 uppercase tracking-wider">
                  Ao Vivo
                </span>
              </h2>
              <p className="text-xs md:text-sm text-gray-500">
                Acompanhe em tempo real o que está rolando nas principais emissoras
              </p>
            </div>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4 transition-opacity duration-300 ${
            isRefreshingPlayingNow ? 'opacity-40' : 'opacity-100'
          }`}
        >
          {playingNowList.map((item) => (
            <div
              key={item.id}
              onClick={() => handlePlayNowClick(item)}
              className="group bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm hover:shadow-lg hover:border-green-400 transition-all duration-300 cursor-pointer flex items-center gap-3.5"
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                <img
                  src={item.logo}
                  alt={item.stationName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className="text-[11px] font-bold text-green-600 truncate flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    {item.stationName}
                  </span>
                  <span className="text-[10px] text-gray-400 whitespace-nowrap">{item.timeAgo}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 truncate group-hover:text-green-700 transition-colors">
                  {item.song}
                </h3>
                <p className="text-xs text-gray-500 truncate flex items-center gap-1 mt-0.5">
                  <Music className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                  {item.artist}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 2: EXPLORE POR GÊNERO                                           */}
      {/* ===================================================================== */}
      <section className="w-full max-w-[1515px] mx-auto px-4 mb-12">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div>
            <h2 className="text-xl md:text-3xl font-bold flex items-center text-gray-900">
              <Disc className="text-yellow-500 mr-2 w-6 h-6 md:w-8 md:h-8" /> Explore por gênero
            </h2>
            <p className="text-xs md:text-sm text-gray-500 mt-0.5">
              Escolha seu estilo musical ou programação favorita para sintonizar
            </p>
          </div>
          {selectedGenre && (
            <button
              onClick={() => {
                setSelectedGenre(null);
                setGenreStations([]);
              }}
              className="flex items-center gap-1 text-xs md:text-sm font-semibold text-gray-600 hover:text-red-600 bg-white border border-gray-200 px-3 py-1.5 rounded-full shadow-sm transition"
            >
              <X size={15} /> Fechar filtro
            </button>
          )}
        </div>

        {/* Grade de Cards de Gênero */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {GENRES_DATA.map((genre) => {
            const isSelected = selectedGenre?.tag === genre.tag;
            return (
              <button
                key={genre.id}
                onClick={() => handleGenreClick(genre)}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-200 border shadow-sm hover:shadow-md active:scale-[0.98] flex flex-col justify-between min-h-[92px]
                  ${
                    isSelected
                      ? 'bg-green-600 border-green-700 text-white ring-2 ring-green-400 ring-offset-1'
                      : 'bg-white border-gray-200/80 hover:border-green-500 text-gray-800'
                  }`}
              >
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${genre.accent} ${
                    isSelected ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                <div className="flex items-start justify-between w-full pl-1">
                  <span
                    className={`font-bold text-sm md:text-base leading-tight transition-colors ${
                      isSelected ? 'text-white' : 'text-gray-900 group-hover:text-green-700'
                    }`}
                  >
                    {genre.name}
                  </span>
                  <div
                    className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white'
                    }`}
                  >
                    <Music className="w-3.5 h-3.5" />
                  </div>
                </div>

                <span
                  className={`text-[11px] font-medium mt-3 pl-1 block ${
                    isSelected ? 'text-green-100' : 'text-gray-500'
                  }`}
                >
                  {genre.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Resultado dinâmico ao clicar em um gênero */}
        {selectedGenre && (
          <div className="mt-6 bg-white rounded-2xl p-4 md:p-6 border border-green-200 shadow-md animate-fade-in">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-600"></span>
                Rádios de <span className="text-green-700">{selectedGenre.name}</span>
              </h3>
              <button
                onClick={() => {
                  setSelectedGenre(null);
                  setGenreStations([]);
                }}
                className="text-xs font-semibold text-gray-500 hover:text-red-500 flex items-center gap-1"
              >
                <X size={15} /> Limpar
              </button>
            </div>
            <StationList
              stations={genreStations}
              isLoading={loadingGenre}
              emptyMessage={`Nenhuma rádio encontrada para o gênero "${selectedGenre.name}".`}
            />
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 3: RÁDIOS POR ESTADO                                            */}
      {/* ===================================================================== */}
      <section className="w-full max-w-[1515px] mx-auto px-4 mb-12">
        <div className="bg-white rounded-3xl p-5 md:p-8 shadow-md border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl md:text-3xl font-bold flex items-center text-gray-900">
                <MapPin className="text-green-600 mr-2 w-6 h-6 md:w-8 md:h-8" /> Rádios por estado
              </h2>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                Selecione um estado brasileiro para ouvir as emissoras locais da sua região
              </p>
            </div>

            {/* Campo de busca rápida de estado */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={stateFilterText}
                onChange={(e) => setStateFilterText(e.target.value)}
                placeholder="Filtrar estado ou UF (ex: MG, SP)..."
                className="w-full pl-9 pr-8 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white transition"
              />
              {stateFilterText && (
                <button
                  onClick={() => setStateFilterText('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Grid dos 27 Estados (UF + Nome) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-2.5">
            {filteredStates.map((st) => {
              const isSelected = selectedState?.uf === st.uf;
              return (
                <button
                  key={st.uf}
                  onClick={() => handleStateClick(st)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-200 active:scale-95
                    ${
                      isSelected
                        ? 'bg-green-600 border-green-700 text-white shadow-md'
                        : 'bg-gray-50/80 border-gray-200/80 hover:bg-green-50 hover:border-green-500 text-gray-700'
                    }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0 transition-colors
                      ${
                        isSelected
                          ? 'bg-yellow-400 text-gray-900'
                          : 'bg-white text-green-700 border border-gray-200 shadow-2xs'
                      }`}
                  >
                    {st.uf}
                  </span>
                  <span
                    className={`text-xs font-semibold truncate ${
                      isSelected ? 'text-white' : 'text-gray-800'
                    }`}
                  >
                    {st.name}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredStates.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-4">
              Nenhum estado encontrado para "{stateFilterText}".
            </p>
          )}

          {/* Resultado dinâmico das rádios do estado selecionado */}
          {selectedState && (
            <div className="mt-6 pt-6 border-t border-gray-100 animate-fade-in">
              <div className="flex items-center justify-between mb-4 bg-green-50 p-3.5 rounded-xl border border-green-100">
                <h3 className="text-base md:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-green-600 text-white text-xs font-extrabold">
                    {selectedState.uf}
                  </span>
                  Rádios de <span className="text-green-700">{selectedState.name}</span>
                </h3>
                <button
                  onClick={() => {
                    setSelectedState(null);
                    setStateStations([]);
                  }}
                  className="flex items-center gap-1 text-xs md:text-sm font-semibold text-gray-600 hover:text-red-500 bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm transition"
                >
                  <X size={15} /> Fechar
                </button>
              </div>

              <StationList
                stations={stateStations}
                isLoading={loadingState}
                emptyMessage={`Nenhuma rádio encontrada no estado de ${selectedState.name} no momento.`}
              />
            </div>
          )}
        </div>
      </section>

      {/* RÁDIOS DO BRASIL */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 md:mb-6 px-4">
          <h2 className="text-xl md:text-3xl font-bold flex items-center text-gray-900">
            <Globe className="text-green-600 mr-2 w-6 h-6 md:w-8 md:h-8" /> Rádios do Brasil
          </h2>
          <button
            onClick={() => navigate('/countries/Brazil')}
            className="text-xs md:text-sm font-semibold text-green-600 hover:text-green-800 transition"
          >
            Ver todas
          </button>
        </div>
        <StationList
          stations={brazilStations}
          isLoading={loadingBrazil}
          emptyMessage="Nenhuma estação brasileira disponível no momento."
        />
      </section>

      {/* ESTAÇÕES POPULARES */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 md:mb-6 px-4">
          <h2 className="text-xl md:text-3xl font-bold flex items-center text-gray-900">
            <TrendingUp className="text-yellow-500 mr-2 w-6 h-6 md:w-8 md:h-8" /> Mais Ouvidas
          </h2>
          <button
            onClick={() => navigate('/browse')}
            className="text-xs md:text-sm font-semibold text-yellow-600 hover:text-yellow-800 transition"
          >
            Ver todas
          </button>
        </div>
        <StationList
          stations={popularStations}
          isLoading={loadingPopular}
          emptyMessage="Carregando estações populares..."
        />
      </section>

      {/* ESTAÇÕES EM DESTAQUE */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 md:mb-6 px-4">
          <h2 className="text-xl md:text-3xl font-bold flex items-center text-gray-900">
            <Star className="text-red-500 mr-2 w-6 h-6 md:w-8 md:h-8" /> Em Destaque
          </h2>
        </div>
        <StationList
          stations={featuredStations}
          isLoading={loadingPopular}
          emptyMessage="Nenhuma estação em destaque agora."
        />
      </section>

      {/* ESTAÇÕES RECENTES */}
      {recentlyPlayed.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4 md:mb-6 px-4">
            <h2 className="text-xl md:text-3xl font-bold text-gray-900">Ouvidas Recentemente</h2>
            <button
              onClick={() => navigate('/history')}
              className="text-xs md:text-sm font-semibold text-yellow-600 hover:text-yellow-800 transition"
            >
              Ver todas
            </button>
          </div>
          <StationList
            stations={recentlyPlayed.slice(0, 9)}
            emptyMessage="Nenhuma estação recente."
          />
        </section>
      )}
    </div>
  );
};

export default HomePage;