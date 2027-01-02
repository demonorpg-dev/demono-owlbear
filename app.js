import OBR from "https://esm.sh/@owlbear-rodeo/sdk@3.1.0";

const NAMESPACE = "com.demono.character-sheet/data";
const SLOTS_NAMESPACE = "com.demono.character-sheet/slots";
const CONSULTA_NAMESPACE = "com.demono.character-sheet/consulta";
const GM_SESSION_NAMESPACE = "com.demono.character-sheet/gm-session";
const SYNC_CHANNEL = "com.demono.character-sheet/sync";

const GM_SESSION_BACKUP_KEY = "demono-gm-session-backup";
const SLOTS_BACKUP_KEY = "demono-slots-backup";
const MAX_ROLL_HISTORY = 50;
const MAX_CHARACTER_SLOTS = 2;

const namesMale = [
  "Adalberto","Agnaldo","Alarico","Ambrose","Anselmo","Aparício","Arquibaldo","Astolfo",
  "Aziel","Balduíno","Basílio","Benvindo","Bonifácio","Celestino","Domiciano","Eleutério",
  "Eliseu","Eulógio","Eustáquio","Evaristo","Ezequiel","Firmino","Flaviano","Florenciano",
  "Floriano","Godofredo","Gonçalo","Heráclio","Hermínio","Hilário","Isidoro","Ismael",
  "Lázaro","Lélio","Liberato","Maximiliano","Melquíades","Narciso","Olegário","Orfeu",
  "Quintiliano","Simão","Teobaldo","Teodoro","Teófilo","Timoteo","Ubaldo","Ulpiano",
  "Valdemar","Waldemiro"
];

const namesFemale = [
  "Agnes","Aldegundes","Alma","Amalberga","Amaranta","Ariadne","Azeneth","Belisanda",
  "Belisária","Brígida","Carolaine","Cassandra","Celsina","Dandara","Endelísia","Erminilda",
  "Esmeralda","Eufrozina","Eustóquia","Filomela","Florência","Galdina","Gertrudes","Godelinda",
  "Graciana","Graciolinda","Herenilda","Hermengarda","Idalina","Ildefonsa","Iracema","Isolda",
  "Leocádia","Marigold","Melisande","Nadine","Ozilda","Petronila","Querubina","Salomé",
  "Serafina","Severina","Sidônia","Teodósia","Ubalina","Udalinda","Valdina","Viridiana",
  "Vitalina","Zenaida"
];

const PORTRAITS_MALE = Array.from({ length: 20 }, (_, i) => `retrato-m-${String(i + 1).padStart(2, "0")}.webp`);
const PORTRAITS_FEMALE = Array.from({ length: 20 }, (_, i) => `retrato-f-${String(i + 1).padStart(2, "0")}.webp`);

const pasts = [
  "Adestrador(a) de Animais","Artista de rua","Batedor(a) de carteira","Caçador(a)de ratos","Cartomante",
  "Cata-bosta","Coletor(a) de lixo","Coureiro(a)","Coveiro(a)","Cozinheiro(a)",
  "Fazendeiro(a)","Ferreiro(a)","Herbalista","Lenhador(a)","Mendigo(a)",
  "Mineiro(a)","Pastor(a) de animais","Pedreiro(a)","Pescador(a)","Tocheiro(a)"
];

const deformities = [
  "Nascido sem orelhas","Língua dividida como serpente","Olhos de tamanhos diferentes","Grande cicatriz aparente","Cicatrizes de queimaduras cobrindo partes do corpo",
  "Cheiro estranho e ruim","Pele marcada de cicatrizes","Manchas vermelhas no pescoço e rosto","Pele pálida, aparência cadavérica","Sobrancelha grossa única",
  "Excesso de pelo","Pequena cauda","Grandes verrugas","Dedos extras nas mãos e pés","Dedos a menos numa mão",
  "Pele de textura escamosa","Olho de vidro","Pequena corcunda","Nariz muito grande e curvo","Dedos fundidos nas mãos"
];

const DEFAULT_WEAPONS = [
  "Adaga D4 (Corpo a corpo / Arremesso) | 1",
  "Porrete D4 (Corpo a corpo) | 1",
  "Espada Curta D4 (Corpo a corpo) | 1",
  "Adaga D4 (Corpo a corpo / Arremesso) | 1",
  "Porrete D4 (Corpo a corpo) | 1",
  "Espada Curta D4 (Corpo a corpo) | 1",
  "Foice D4 (Corpo a corpo) | 1",
  "Cajado D4 (Corpo a corpo) | 1",
  "Funda D4 (Arremesso) | 1",
  "Lança D6 (Corpo a corpo / Arremesso) | 1",
  "Espada Longa D6 (Corpo a corpo) | 1",
  "Maça D6 (Corpo a corpo) | 1",
  "Lança D6 (Corpo a corpo / Arremesso) | 1",
  "Espada Longa D6 (Corpo a corpo) | 1",
  "Maça D6 (Corpo a corpo) | 1",
  "Machado D6 (Corpo a corpo) | 1",
  "Mangual D6 (Corpo a corpo) | 1",
  "Arco Longo D6 (Duas mãos, projétil) | 1",
  "Besta D8 (Duas mãos, projétil, recarregar) | 2",
  "Machado de Guerra D8 (Corpo a corpo, pesado, duas mãos) | 2"
];

const DEFAULT_ARMORS = [
  "Sem armadura | -",
  "Sem armadura | -",
  "Sem armadura | -",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro +1 | 1",
  "Arm. Couro Reforçado +2 | 2",
  "Arm. Couro Reforçado +2 | 2",
  "Arm. Couro Reforçado +2 | 2",
  "Arm. Placas Metal +3 (-1 Agilidade, pesada, barulhenta) | 3",
  "Escudo Madeira +1 (Aparar) | 1",
  "Escudo Madeira +1 (Aparar) | 1",
  "Escudo Madeira +1 (Aparar) | 1"
];

const DEFAULT_EQUIPMENT = [
  "Algemas | 1",
  "Ânfora de óleo (500ml, 6h) | 1",
  "Artefato de Feitiçaria (1 feitiço) | 1",
  "Bastão de madeira (3 metros) | 1",
  "Corda (15m) | 1",
  "Curativos (kit básico, 1 ferimento grave) | 1",
  "Escada (3m, corda com degraus de ripa) | 2",
  "Espelho pequeno de metal | 1",
  "Estrepes (10 un, dano D4) | 1",
  "Ferramentas de chaveiro | 1",
  "Gancho de escalada | 2",
  "Giz | -",
  "Graxa (gordura, 1 colher, 20g) | 1",
  "Lampião a óleo | 1",
  "Martelo pequeno | 1",
  "Pé de Cabra | 1",
  "Pederneira (pedra e aço) | 1",
  "Pinos de ferro (12 un) | 1",
  "Saco (capacidade 5 itens) | 1",
  "Tochas (5 un, 1h) | 1"
];

const DEFAULT_TRAUMAS = [
  "Paranoia da Escuridão: certeza de ser observado fora da luz; recusa ficar por último.",
  "Sussurros do Selo: ouve voz debaixo da terra pedindo para abrir a porta.",
  "Aversão ao Silêncio: não suporta silêncio absoluto; precisa fazer barulho para não entrar em pânico.",
  "Tremor nas Mãos: -1 em testes que exijam firmeza fina ou mira.",
  "Insônia do Afogado: sente que está sufocando em água fria e lama ao tentar dormir.",
  "Fúria Súbita: reage com violência desproporcional quando ferido ou contrariado.",
  "Fascínio pela Podridão: curiosidade doentia por cadáveres e feridas abertas.",
  "Vazio Emocional: perde a capacidade de sentir empatia, luto ou alegria.",
  "Culpa de Sangue: acredita ser responsável por todas as mortes recentes do grupo.",
  "Fobia de Água Parada: pânico paralisante ao entrar em lagos, poças ou canais.",
  "Olhar Fixo: esquece de piscar e encara pessoas ou paredes vazias.",
  "Compulsão de Contar: precisa contar passos, degraus, ossos ou marcas antes de agir.",
  "Sombra Desconfiada: convencido de que a própria sombra ou reflexo age contra ele.",
  "Fome Irreal: nunca se sente saciado; mastiga couro, madeira ou come às escondidas.",
  "Desprezo pela Luz: luz forte o irrita; prefere agir na penumbra.",
  "Memória Fragmentada: esquece nomes de aliados ou do passado após horrores.",
  "Riso Histérico: ri descontroladamente em momentos de desespero extremo.",
  "Voto de Ruína: aceita a morte como inevitável (-1 em testes de fuga).",
  "Crença no Vazio: venera a ruína e repete 'a carne é fraca' sem perceber.",
  "Fenda na Mente: alucinações vívidas, sinos na cabeça e feridas que não existem."
];

const DEFAULT_CITY_CATALOG = [
  // Estalagem do Rato
  "Estadia (1 dia / recupera D3 Sangue) | 15 | - | serviço | Estalagem",
  "Refeição quente (sacia a fome) | 5 | - | serviço | Estalagem",

  // Ferraria do Bode Manco
  "Adaga D4 (Corpo a corpo / Arremesso) | 5 | 1 | item | Ferreiro",
  "Porrete D4 (Corpo a corpo) | 5 | 1 | item | Ferreiro",
  "Espada Curta D4 (Corpo a corpo) | 5 | 1 | item | Ferreiro",
  "Foice D4 (Corpo a corpo) | 5 | 1 | item | Ferreiro",
  "Cajado D4 (Corpo a corpo) | 5 | 1 | item | Ferreiro",
  "Lança D6 (Corpo a corpo / Arremesso) | 10 | 1 | item | Ferreiro",
  "Espada Longa D6 (Corpo a corpo) | 10 | 1 | item | Ferreiro",
  "Maça D6 (Corpo a corpo) | 10 | 1 | item | Ferreiro",
  "Machado D6 (Corpo a corpo) | 10 | 1 | item | Ferreiro",
  "Machado de Guerra D8 (Corpo a corpo, pesado, duas mãos) | 20 | 2 | item | Ferreiro",
  "Martelo de Guerra D8 (Corpo a corpo, pesado, duas mãos) | 20 | 2 | item | Ferreiro",
  "Alabarda D8 (Corpo a corpo, pesado, duas mãos) | 20 | 2 | item | Ferreiro",
  "Funda D4 (Arremesso) | 5 | 1 | item | Ferreiro",
  "Arco Longo D6 (Duas mãos, projétil) | 20 | 1 | item | Ferreiro",
  "Besta D8 (Duas mãos, projétil, recarrega) | 30 | 2 | item | Ferreiro",
  "20 Flechas | 10 | 1 | item | Ferreiro",
  "10 Virotes | 10 | 1 | item | Ferreiro",
  "Arm. Couro +1 | 10 | 1 | item | Ferreiro",
  "Arm. Couro Reforçado +2 | 20 | 2 | item | Ferreiro",
  "Arm. Placas Metal +3 (-1 Agilidade, pesada, barulhenta) | 40 | 3 | item | Ferreiro",
  "Escudo Madeira +1 | 10 | 1 | item | Ferreiro",

  // Casa da Viúva
  "Estadia (1 dia / recupera D2 Sangue) | 10 | - | serviço | Taverna",
  "Caneca de cerveja azeda (sacia a sede) | 5 | - | serviço | Taverna",
  "Refeição quente (sacia a fome) | 5 | - | serviço | Taverna",
  "Companhia simples (chance 1 em 10 de remover 1 Corrupção) | 15 | - | serviço | Taverna",
  "Companhia com noite completa (chance 1 em 6 de remover 1 Corrupção) | 40 | - | serviço | Taverna",
  "Jogatina e Aposta (chance 1 em 6 de remover Corrupção) | 40 | - | serviço | Taverna",

  // Mercado de Tralhas
  "Algemas | 10 | 1 | item | Mercado",
  "Apito | 5 | - | item | Mercado",
  "Artefato de Feitiçaria (1 feitiço) | 40 | 1 | item | Mercado",
  "Balde | 5 | 1 | item | Mercado",
  "Bolas de madeira pequenas (10 un) | 5 | 1 | item | Mercado",
  "Cinzel | 5 | 1 | item | Mercado",
  "Enxada pequena | 10 | 1 | item | Mercado",
  "Espelho pequeno de metal | 5 | 1 | item | Mercado",
  "Estrepes (10 un, dano d4) | 5 | 1 | item | Mercado",
  "Ferramentas de chaveiro | 25 | 1 | item | Mercado",
  "Garrafa pequena | 5 | 1 | item | Mercado",
  "Graxa (gordura, 1 colher, 20g) | 1 | 1 | item | Mercado",
  "Marreta (duas mãos) | 10 | 2 | item | Mercado",
  "Pá pequena | 10 | 1 | item | Mercado",
  "Panela | 5 | 1 | item | Mercado",
  "Pedra de amolar | 1 | 1 | item | Mercado",
  "Picareta | 10 | 1 | item | Mercado",
  "Rede de pesca | 5 | 1 | item | Mercado",

  // Armazém do Corvo
  "Ânfora de óleo (500ml, 6h) | 5 | 1 | item | Armazém",
  "Barbante (20 m) | 1 | 1 | item | Armazém",
  "Bastão de madeira (3 metros) | 5 | 1 | item | Armazém",
  "Corda (15m) | 5 | 1 | item | Armazém",
  "Cravos de Ferro (10 un) | 5 | 1 | item | Armazém",
  "Curativos (kit básico, 1 ferimento grave) | 5 | 1 | item | Armazém",
  "Escada (3m, corda com degraus de ripa) | 10 | 2 | item | Armazém",
  "Gancho de escalada | 10 | 2 | item | Armazém",
  "Giz | 1 | - | item | Armazém",
  "Lampião a óleo | 10 | 1 | item | Armazém",
  "Martelo pequeno | 10 | 1 | item | Armazém",
  "Mochila (capacidade 16 itens) | 15 | - | item | Armazém",
  "Pé de Cabra | 10 | 1 | item | Armazém",
  "Pederneira (pedra e aço) | 1 | 1 | item | Armazém",
  "Pinos de ferro (12 un) | 10 | 1 | item | Armazém",
  "Ração de viagem (1 dia, para 1 pessoa) | 1 | 1 | item | Armazém",
  "Saco de dormir | 5 | 1 | item | Armazém",
  "Saco grande (capacidade 15 itens) | 10 | 1 | item | Armazém",
  "Saco médio (capacidade 10 itens) | 5 | 1 | item | Armazém",
  "Saco pequeno (capacidade 5 itens) | 1 | 1 | item | Armazém",
  "Tochas (5 un, 1h) | 5 | 1 | item | Armazém",
  "Velas (10 un) | 1 | 1 | item | Armazém",

  // Capela do Vazio
  "Curativos (kit básico) | 5 | 1 | item | Capela",
  "Artefato de Feitiçaria (1 feitiço) | 40 | 1 | item | Capela",
  "Tratamento de ferimentos (1 dia, recupera D6 Sangue) | 30 | - | serviço | Capela",
  "Tratamento de doenças (1 dia, remove doença simples) | 30 | - | serviço | Capela",
  "Ritual de purificação (chance de 1 em 6 de remover maldição) | 40 | - | serviço | Capela"
];

function createDefaultShops() {
  return [
    { id: "shop-estalagem", name: "Estalagem do Rato", desc: "Hospedagem e alimentação para os membros da guilda do Rato Morto.", category: "Estalagem", visible: true, items: [] },
    { id: "shop-ferreiro", name: "Ferraria do Bode Manco", desc: "Compra e venda de armas e armaduras. Reparos e fabricação de equipamentos.", category: "Ferreiro", visible: true, items: [] },
    { id: "shop-taverna", name: "Casa da Viúva", desc: "Taverna, jogos, bebidas, companhia adulta consensual e quartos privados com estadia por dia.", category: "Taverna", visible: true, items: [] },
    { id: "shop-mercado", name: "Mercado de Tralhas", desc: "Compra e venda de objetos recuperados e outras tralhas.", category: "Mercado", visible: true, items: [] },
    { id: "shop-armazem", name: "Armazém do Corvo", desc: "Venda de mantimentos e equipamentos de sobrevivência e exploração.", category: "Armazém", visible: true, items: [] },
    { id: "shop-capela", name: "Capela do Vazio", desc: "Rituais de purificação e tratamento de ferimentos e doenças. Itens de feitiçaria disponíveis.", category: "Capela", visible: true, items: [] }
  ];
}

let customTables = {
  weapons: [...DEFAULT_WEAPONS],
  armors: [...DEFAULT_ARMORS],
  equipment: [...DEFAULT_EQUIPMENT],
  traumas: [...DEFAULT_TRAUMAS]
};

let cityState = {
  enabled: true,
  catalog: [...DEFAULT_CITY_CATALOG],
  shops: createDefaultShops()
};
let cityCart = {};
let cityBuyerSlotIndex = 0;
let chestTargetSlotIndex = 0;

let dungeonState = {
  turn: 0,
  torchRemaining: 6,
  encounterChance: 6,
  marchOrder: [],
  marchColumns: 1
};

let savedCharacters = [];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

let character = null;
let mySlots = [];
let activeSlotIndex = 0;
let inOwlbear = false;
let isGM = false;
let myPlayerId = null;
let viewingPlayerId = "self-0";
let lastParty = [];
let activeNoteObservers = [];
let saveTimer = null;
let gmSessionSaveTimer = null;

let gmFolders = [];
let activeGmFolderId = "default";
let draggedNoteId = null;

let shelterState = { chest: [], chestGold: 0, folders: [], activeFolderId: "chest" };
let draggedShelterNoteId = null;

let mapState = { folders: [{ id: "map-default", name: "Geral", notes: [] }], activeFolderId: "map-default" };
let draggedMapNoteId = null;

let explorationState = { folders: [{ id: "exp-default", name: "Descobertas", notes: [] }], activeFolderId: "exp-default" };
let draggedExplorationNoteId = null;

let highlightedNoteId = null;

let consultaMarkdown = "# **Consulta Rápida**\n\n# **1. Atributos e Testes**\n\n**D20 + Atributo ≥ Nível de Desafio (ND)**\n\n**Físico:** Golpear, resistir, carregar, sobreviver\n\n**Agilidade:** Esquivar, correr, mirar, escapar\n\n**Vontade:** Feitiçaria, resistir à loucura, intimidar\n\n| | Nível de Desafio (ND) |\n| :--- | :--- |\n| 6 | Ridículo |\n| 9 | Fácil |\n| 12 | Normal |\n| 15 | Perigoso |\n| 18+ | Mortal |\n\n# **2. Feitiçaria**\n\nPersonagem deve segurar o artefato, gastar 1pt sangue e concentrar por 1 turno.\n\nPode usar mais Pontos de Sangue para potencializar o feitiço, aumentando o efeito ou ganhando bônus de +1 no teste por sangue gasto.\n\nEm caso de falha, o feitiço não funciona e gera algum tipo de catástrofe. O personagem também ganha 1 pt corrupção.\n\nExiste 1 chance em 6 de receber 1 pt de corrupção a cada ritual.\n\n# **3. Tabela de Armas**\n\n| Arma | Dano | Carga | Característica | Valor |\n| :--- | :--- | :--- | :--- | :--- |\n| Desarmado | D2 | - | - | - |\n| Adaga, Porrete, Espada Curta, Foice, Cajado, Funda etc | D4 | 1 | Corpo a corpo / Arremesso | 5 |\n| Lança, Espada Longa, Maça, Machado, Mangual, etc | D6 | 1 | Corpo a corpo / Arremesso | 10 |\n| Alabarda, Martelo de Guerra, Machado de Guerra, Espada Larga, etc | D8 | 2 | Corpo a corpo, pesado, duas mãos | 20 |\n| Arco Longo | D6 | 1 | Duas mãos, projétil | 20 |\n| Besta (1 turno para recarregar) | D8 | 2 | Duas mãos, lento, projétil, recarregar | 30 |\n| 20 Flechas | | 1 | Munição | 10 |\n| 10 Virotes | | 1 | Munição | 10 |\n\n*Armas improvisadas causam dano D4.*\n\n# **4. Tabela de Armaduras**\n\n| Armadura | Proteção | Carga | Característica | Valor |\n| :--- | :--- | :--- | :--- | :--- |\n| Sem armadura | - | - | - | - |\n| Arm. Peles | +1 | 1 | - | 10 |\n| Arm. Couraça | +2 | 2 | - | 20 |\n| Arm. com Placas Metal | +3, -1 Agilidade | 3 | Pesada, barulhenta | 40 |\n| Escudo Madeira | +1 | 1 | Aparar | 10 |\n\n*Pode usar escudo para absorver todo o dano de um ataque, mas ele irá quebrar.*\n\n# **5. Equipamentos de exploração**\n\n| Equipamento | Carga | Valor |\n| :--- | :--- | :--- |\n| Algemas | 1 | 10 |\n| Ânfora de óleo (500ml, 6h) | 1 | 5 |\n| Artefato de Feitiçaria (1 feitiço) | 1 | 25 |\n| Bastão de madeira (3 metros) | 1 | 5 |\n| Corda (15m) | 1 | 5 |\n| Curativos (kit básico, 1 ferimento grave) | 1 | 5 |\n| Espelho (pequeno, feito de aço) | 1 | 5 |\n| Estrepes (10 un, dano D4) | 1 | 5 |\n| Ferramentas de chaveiro | 1 | 25 |\n| Gancho de escalada | 2 | 10 |\n| Giz | - | 1 |\n| Graxa (gordura, 1 colher, 20g) | 1 | 1 |\n| Lampião a óleo | 1 | 10 |\n| Martelo (pequeno) | 1 | 10 |\n| Mochila (capacidade 16 itens) | - | 5 |\n| Pé de Cabra | 1 | 10 |\n| Pederneira (pedra e aço) | 1 | 1 |\n| Pinos de ferro (12 un) | 1 | 10 |\n| Saco (capacidade 5 itens) | 1 | 5 |\n| Tochas (5 un, 1h) | 1 | 5 |\n| Ração de viagem (1 dia, para 1 pessoa) | 1 | 1 |\n| Escada (3m, corda com degraus de ripa) | 2 | 10 |";
let consultaEditing = false;
let consultaSearchTerm = "";
let rollHistory = [];
let diceAnimTimer = null;
let diceHideTimer = null;
let creaturesState = { hideRolls: false, items: [] };

function die(sides) {
  const range = 0x100000000;
  const limit = range - (range % sides);
  const a = new Uint32Array(1);
  do { crypto.getRandomValues(a); } while (a[0] >= limit);
  return (a[0] % sides) + 1;
}

function pick(a) { return a[die(a.length) - 1]; }

function attrRoll() {
  const total = die(6) + die(6);
  return ({2:-3,3:-3,4:-2,5:-2,6:-1,7:-1,8:0,9:0,10:1,11:1,12:2})[total];
}

function genId() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
}

function broadcast(type, payload = {}) {
  if (!inOwlbear || !OBR.broadcast?.sendMessage) return;
  try {
    OBR.broadcast.sendMessage(SYNC_CHANNEL, { type, payload, senderId: myPlayerId, ts: Date.now() }, { destination: "ALL" });
  } catch (e) { console.error("Broadcast error:", e); }
}

function parseTableEntry(raw) {
  const s = String(raw || "").trim();
  if (!s) return { name: "", load: "" };
  if (s.includes("|")) {
    const parts = s.split("|");
    return { name: parts[0].trim(), load: parts.slice(1).join("|").trim() };
  }
  const m = s.match(/\((\d+(?:[.,]\d+)?)\)\s*$/);
  if (m) return { name: s, load: m[1] };
  if (s.includes("(-)")) return { name: s, load: "-" };
  return { name: s, load: "" };
}

function detectDieFromWeaponName(name) {
  const m = String(name || "").match(/\bd(2|4|6|8|10|12)\b/i);
  return m ? m[1] : "2";
}

function populatePortraitOptions() {
  const sel = $("#portraitSelect");
  if (!sel || sel.options.length > 0) return;
  const emptyOpt = document.createElement("option");
  emptyOpt.value = "retrato-vazio.webp";
  emptyOpt.textContent = "retrato-vazio";
  sel.append(emptyOpt);

  const mg = document.createElement("optgroup");
  mg.label = "Masculinos";
  PORTRAITS_MALE.forEach(file => {
    const opt = document.createElement("option");
    opt.value = file;
    opt.textContent = file.replace(".webp", "");
    mg.append(opt);
  });
  const fg = document.createElement("optgroup");
  fg.label = "Femininos";
  PORTRAITS_FEMALE.forEach(file => {
    const opt = document.createElement("option");
    opt.value = file;
    opt.textContent = file.replace(".webp", "");
    fg.append(opt);
  });
  sel.append(mg, fg);
}

function parseCityCatalogLine(line) {
  const parts = String(line || "").split("|").map(p => p.trim());
  const name = parts[0] || "";
  if (!name) return null;
  const price = Math.max(0, Number(parts[1]) || 0);
  const load = parts[2] ?? "";
  const type = String(parts[3] || "item").toLowerCase().startsWith("s") ? "servico" : "item";
  const category = parts[4] || "";
  return { name, price, load, type, category };
}

function sanitizeFilename(name) {
  return (name || "Jogador")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "_");
}

function blankCharacter() {
  return {
    id: genId(),
    name: "", age: "", past: "", deformity: "",
    level: 1, xp: 0, portrait: "retrato-vazio.webp",
    physical: 0, agility: 0, will: 0, blood: 1, bloodMax: 1,
    weaponRight: "", weaponRightLoad: "", weaponRightDie: "2",
    weaponLeft: "", weaponLeftLoad: "", weaponLeftDie: "2",
    armor: "", armorRd: 0, armorLoad: "", traumas: Array(6).fill(""),
    corruption: 0, inventory: [], wealth: 0, notes: "", purchaseHistory: []
  };
}

function normalizeCharacter(raw) {
  const base = blankCharacter();
  if (!raw || typeof raw !== "object") return base;
  const merged = { ...base, ...raw };
  merged.id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : genId();
  if (raw.bloodMax === undefined || raw.bloodMax === null || raw.bloodMax === "") {
    merged.bloodMax = Number(raw.blood) || base.bloodMax;
  }
  merged.notes = raw.notes ?? "";
  merged.level = raw.level !== undefined && raw.level !== null && raw.level !== "" ? Number(raw.level) || 1 : 1;
  merged.xp = raw.xp !== undefined && raw.xp !== null && raw.xp !== "" ? Number(raw.xp) || 0 : 0;
  merged.portrait = typeof raw.portrait === "string" && raw.portrait.trim() ? raw.portrait.trim() : "retrato-vazio.webp";
  merged.weaponLeftDie = raw.weaponLeftDie && String(raw.weaponLeftDie).trim() ? String(raw.weaponLeftDie) : (detectDieFromWeaponName(merged.weaponLeft) || "2");
  merged.weaponRightDie = raw.weaponRightDie && String(raw.weaponRightDie).trim() ? String(raw.weaponRightDie) : (detectDieFromWeaponName(merged.weaponRight) || "2");
  merged.armorRd = raw.armorRd !== undefined && raw.armorRd !== null && raw.armorRd !== "" ? Number(raw.armorRd) || 0 : 0;
  merged.traumas = Array.isArray(raw.traumas) ? raw.traumas.slice(0, 6) : Array(6).fill("");
  while (merged.traumas.length < 6) merged.traumas.push("");
  merged.inventory = Array.isArray(raw.inventory) ? raw.inventory : [];
  merged.corruption = Math.max(0, Math.min(36, Number(raw.corruption) || 0));
  merged.wealth = Number(raw.wealth) || 0;
  merged.purchaseHistory = Array.isArray(raw.purchaseHistory) ? raw.purchaseHistory : [];
  return merged;
}

function generatedCharacter() {
  const c = blankCharacter();
  const isFemale = die(2) === 2;
  c.name = pick(isFemale ? namesFemale : namesMale);
  c.portrait = pick(isFemale ? PORTRAITS_FEMALE : PORTRAITS_MALE);
  c.age = die(20) + die(20) + 10;
  c.past = "Ex-" + pick(pasts);
  c.deformity = pick(deformities);
  c.level = 1;
  c.xp = 0;
  c.physical = attrRoll();
  c.agility = attrRoll();
  c.will = attrRoll();
  c.blood = die(6);
  c.bloodMax = c.blood;

  const wEntry = parseTableEntry(pick(customTables.weapons.length ? customTables.weapons : DEFAULT_WEAPONS));
  c.weaponRight = wEntry.name;
  c.weaponRightLoad = wEntry.load;
  c.weaponRightDie = detectDieFromWeaponName(wEntry.name) || "2";
  c.weaponLeftDie = "2";

  const aEntry = parseTableEntry(pick(customTables.armors.length ? customTables.armors : DEFAULT_ARMORS));
  c.armor = aEntry.name;
  c.armorLoad = aEntry.load;
  const rdMatch = aEntry.name.match(/\+(\d+)/);
  c.armorRd = rdMatch ? Number(rdMatch[1]) : 0;

  const eqList = customTables.equipment.length ? customTables.equipment : DEFAULT_EQUIPMENT;
  c.inventory = [
    { name: "Ração de viagem (3 dias, para 1 pessoa)", load: "" },
    { name: "Tocha (3 un, 1h)", load: "" },
    ...Array.from({ length: 4 }, () => {
      const eEntry = parseTableEntry(pick(eqList));
      return { name: eEntry.name, load: eEntry.load };
    })
  ];
  c.wealth = (die(6) + die(6)) * 10;
  c.notes = "";
  c.purchaseHistory = [];
  return c;
}

// ===== Persistência da Sessão Completa na Conta do Mestre =====
function buildSessionPayload() {
  return {
    game: "DEMONO",
    version: 9,
    type: "gm-session",
    savedAt: Date.now(),
    gmNotes: { folders: gmFolders, activeFolderId: activeGmFolderId },
    mapNotes: mapState,
    exploration: explorationState,
    creatures: creaturesState,
    shelter: shelterState,
    tables: customTables,
    city: cityState,
    dungeon: dungeonState,
    rolls: rollHistory,
    savedCharacters: savedCharacters.filter(c => String(c?.name || "").trim())
  };
}

function applySessionPayload(data) {
  if (!data || typeof data !== "object") return;
  if (data.gmNotes) {
    gmFolders = normalizeGmFolders(data.gmNotes);
    activeGmFolderId = data.gmNotes.activeFolderId || gmFolders[0].id;
  }
  if (data.mapNotes) mapState = normalizeLinkedBoard(data.mapNotes, "map-default", "Geral");
  if (data.exploration) explorationState = normalizeLinkedBoard(data.exploration, "exp-default", "Descobertas");
  if (data.creatures) creaturesState = normalizeCreatures(data.creatures);
  if (data.shelter) shelterState = normalizeShelter(data.shelter);
  if (data.tables) { customTables = normalizeTables(data.tables); populateTablesEditor(); }
  if (data.city) cityState = normalizeCity(data.city);
  if (data.dungeon) dungeonState = normalizeDungeon(data.dungeon);
  if (Array.isArray(data.rolls)) rollHistory = data.rolls.slice(0, MAX_ROLL_HISTORY);
  if (Array.isArray(data.savedCharacters)) {
    savedCharacters = data.savedCharacters.map(normalizeCharacter).filter(c => String(c.name || "").trim());
  }
}

function scheduleSaveGmSession() {
  if (!isGM) return;
  clearTimeout(gmSessionSaveTimer);
  gmSessionSaveTimer = setTimeout(saveGmSession, 250);
}

async function saveGmSession() {
  if (!isGM) return;
  const payload = buildSessionPayload();
  try {
    localStorage.setItem(GM_SESSION_BACKUP_KEY, JSON.stringify(payload));
    if (inOwlbear && OBR.player?.setMetadata) {
      await OBR.player.setMetadata({ [GM_SESSION_NAMESPACE]: payload });
    }
    const btn = $("#restoreGmSessionBtn");
    if (btn) btn.hidden = false;
  } catch (e) { console.error("Erro ao salvar sessão do mestre:", e); }
}

async function loadGmSession() {
  if (!isGM) return;
  try {
    let raw = null;
    const localRaw = localStorage.getItem(GM_SESSION_BACKUP_KEY);
    if (inOwlbear && OBR.player?.getMetadata) {
      const meta = await OBR.player.getMetadata();
      raw = meta?.[GM_SESSION_NAMESPACE];
    }
    if (!raw && localRaw) raw = JSON.parse(localRaw);
    if (raw) applySessionPayload(raw);
  } catch (e) { console.error("Erro ao carregar sessão do mestre:", e); }
}

function broadcastSharedStateToAll() {
  if (!isGM) return;
  broadcast("FULL_SYNC", {
    shelter: shelterState,
    exploration: explorationState,
    tables: customTables,
    city: cityState,
    rolls: rollHistory,
    savedCharacters: savedCharacters.filter(c => String(c?.name || "").trim())
  });
}

function upsertSavedCharacter(charObj) {
  if (!charObj) return;
  const normalized = normalizeCharacter(charObj);
  if (!String(normalized.name || "").trim()) return;
  const idx = savedCharacters.findIndex(c => c.id === normalized.id);
  if (idx !== -1) savedCharacters[idx] = normalized;
  else savedCharacters.push(normalized);
}

function isViewingSelf() {
  return viewingPlayerId === "self" || viewingPlayerId === "self-0" || viewingPlayerId === "self-1";
}

function isReadOnly() {
  return !isViewingSelf();
}

function parseLoadValue(val) {
  if (val === null || val === undefined) return 0;
  const s = String(val).trim().replace(",", ".");
  if (!s || s === "-") return 0;
  const n = parseFloat(s);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function getLoadMetrics(charObj) {
  const c = charObj || character;
  if (!c) return { totalLoad: 0, maxLoad: 9, excess: 0, armorPenalty: 0 };
  const items = Array.isArray(c.inventory) ? c.inventory : [];
  const invLoad = items.reduce((sum, item) => sum + parseLoadValue(item?.load), 0);
  const gearLoad = parseLoadValue(c.weaponLeftLoad) + parseLoadValue(c.weaponRightLoad) + parseLoadValue(c.armorLoad);
  const totalLoad = invLoad + gearLoad;
  const physical = Number(c.physical) || 0;
  const maxLoad = 9 + physical;
  const excess = Math.max(0, totalLoad - maxLoad);
  const armorLoadVal = parseLoadValue(c.armorLoad);
  const armorPenalty = armorLoadVal >= 3 ? 1 : 0;
  return { totalLoad, maxLoad, excess, armorPenalty };
}

function getAttrPenalty(attrKey, charObj) {
  const { excess, armorPenalty } = getLoadMetrics(charObj);
  return attrKey === "agility" ? excess + armorPenalty : excess;
}

function getEncumbranceFullMessage(excess) {
  const fmt = Number.isInteger(excess) ? excess : Number(excess.toFixed(1));
  if (excess <= 0) return "";
  if (excess <= 3) return `Sobrecarga leve. Aumenta o cansaço. Penalidade de -${fmt} nos testes.`;
  if (excess <= 6) return `Sobrecarga moderada. Reduz o deslocamento pela metade. Penalidade de -${fmt} nos testes.`;
  return `Sobrecarga pesada. Personagem não consegue andar. Penalidade de -${fmt} nos testes.`;
}

function updateBloodIndicator() {
  const bloodAttr = $("#bloodAttribute");
  const deadIcon = $("#bloodDeadIcon");
  const agonyAlert = $("#bloodAgonyAlert");
  if (!character) return;
  const bloodVal = Number(character.blood);
  const isDead = bloodVal <= 0;
  if (bloodAttr) bloodAttr.classList.toggle("blood-dead", isDead);
  if (deadIcon) deadIcon.hidden = !isDead;

  if (agonyAlert) {
    if (bloodVal <= -3) {
      agonyAlert.textContent = "A carne falha de vez. O golpe parte o corpo, esmaga o crânio ou rasga a garganta. Não há volta.";
      agonyAlert.classList.add("fatal");
      agonyAlert.hidden = false;
    } else if (bloodVal <= 0) {
      agonyAlert.textContent = "O desgraçado está agonizando a beira da morte. Role a tabela de agonia para ver por quanto tempo ainda viverá. Receba 1 ponto de corrupção.";
      agonyAlert.classList.remove("fatal");
      agonyAlert.hidden = false;
    } else {
      agonyAlert.textContent = "";
      agonyAlert.classList.remove("fatal");
      agonyAlert.hidden = true;
    }
  }
}

function updatePortraitPreview() {
  const img = $("#portraitPreview");
  if (!img || !character) return;
  const file = (character.portrait && String(character.portrait).trim()) ? String(character.portrait).trim() : "retrato-vazio.webp";
  img.style.display = "block";
  img.src = `/demono-owlbear/retratos/${file}`;
}

function updateDamageButtons() {
  if (!character) return;
  const ro = isReadOnly();
  const lBtn = $("#rollLeftDmgBtn");
  const rBtn = $("#rollRightDmgBtn");
  const lDie = character.weaponLeftDie || "2";
  const rDie = character.weaponRightDie || "2";
  if (lBtn) {
    lBtn.textContent = `D${lDie}`;
    lBtn.disabled = ro;
  }
  if (rBtn) {
    rBtn.textContent = `D${rDie}`;
    rBtn.disabled = ro;
  }
}

function updateLoadSummary() {
  if (!character) return;
  const { totalLoad, maxLoad, excess, armorPenalty } = getLoadMetrics(character);
  const formattedTotal = Number.isInteger(totalLoad) ? totalLoad : Number(totalLoad.toFixed(1));
  const formattedExcess = Number.isInteger(excess) ? excess : Number(excess.toFixed(1));

  const statusEl = $("#loadStatus");
  if (statusEl) {
    statusEl.textContent = `Carga: ${formattedTotal} / ${maxLoad}`;
    statusEl.classList.toggle("overloaded", excess > 0);
  }

  const alertEl = $("#encumbranceAlert");
  if (alertEl) {
    const msgs = [];
    if (excess > 0) msgs.push(getEncumbranceFullMessage(excess));
    if (armorPenalty > 0) msgs.push("Armadura pesada (Carga 3+): -1 em Agilidade.");
    if (msgs.length) {
      alertEl.textContent = msgs.join(" ");
      alertEl.hidden = false;
    } else {
      alertEl.textContent = "";
      alertEl.hidden = true;
    }
  }

  $$("[data-penalty]").forEach(el => {
    const key = el.dataset.penalty;
    const pen = getAttrPenalty(key, character);
    if (pen > 0) {
      const fmtPen = Number.isInteger(pen) ? pen : Number(pen.toFixed(1));
      el.textContent = `-${fmtPen}`;
      el.title = key === "agility" && armorPenalty > 0
        ? (excess > 0 ? `Sobrecarga (-${formattedExcess}) + Armadura pesada Carga 3+ (-1)` : "Armadura pesada Carga 3+ (-1)")
        : `Sobrecarga (-${formattedExcess})`;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  });
}

function hasGmSessionBackup() {
  try { return Boolean(localStorage.getItem(GM_SESSION_BACKUP_KEY)); } catch { return false; }
}

function applyReadOnlyUI() {
  const onPlayers = viewingPlayerId === "players";
  const onNotes = viewingPlayerId === "gm-notes";
  const onMap = viewingPlayerId === "map";
  const onExploration = viewingPlayerId === "exploration";
  const onShelter = viewingPlayerId === "shelter";
  const onConsulta = viewingPlayerId === "consulta";
  const onRolls = viewingPlayerId === "rolls";
  const onCreatures = viewingPlayerId === "creatures";
  const onCity = viewingPlayerId === "city";
  const onDungeon = viewingPlayerId === "dungeon";
  const onSheet = !(onPlayers || onNotes || onMap || onExploration || onShelter || onConsulta || onRolls || onCreatures || onCity || onDungeon);

  const sheet = $(".sheet");
  const playersView = $("#playersView");
  const notesView = $("#gmNotesView");
  const mapView = $("#mapView");
  const explorationView = $("#explorationView");
  const shelterView = $("#shelterView");
  const consultaView = $("#consultaView");
  const rollsView = $("#rollsView");
  const creaturesView = $("#creaturesView");
  const cityView = $("#cityView");
  const dungeonView = $("#dungeonView");

  if (sheet) sheet.hidden = !onSheet;
  if (playersView) playersView.hidden = !onPlayers;
  if (notesView) notesView.hidden = !onNotes;
  if (mapView) mapView.hidden = !onMap;
  if (explorationView) explorationView.hidden = !onExploration;
  if (shelterView) shelterView.hidden = !onShelter;
  if (consultaView) consultaView.hidden = !onConsulta;
  if (rollsView) rollsView.hidden = !onRolls;
  if (creaturesView) creaturesView.hidden = !onCreatures;
  if (cityView) cityView.hidden = !onCity;
  if (dungeonView) dungeonView.hidden = !onDungeon;

  const ro = isReadOnly();
  if (sheet) sheet.classList.toggle("readonly", ro);

  const backBar = $("#gmBackBar");
  if (backBar) backBar.hidden = !(isGM && ro && onSheet);

  const sheetActionsBar = $("#sheetActionsBar");
  if (sheetActionsBar) sheetActionsBar.hidden = ro || !onSheet;

  const restoreBtn = $("#restoreBackupBtn");
  if (restoreBtn) restoreBtn.hidden = ro || !onSheet;

  const restoreGmBtn = $("#restoreGmSessionBtn");
  if (restoreGmBtn) restoreGmBtn.hidden = !isGM || !hasGmSessionBackup();

  const deleteSlotBtn = $("#deleteSlotBtn");
  if (deleteSlotBtn) deleteSlotBtn.hidden = ro || !onSheet || mySlots.length <= 1;

  const badge = $("#gmViewBadge");
  if (badge) badge.hidden = !ro || !onSheet;

  $$("[data-field]").forEach(el => { el.disabled = ro; });
  $$(".sheet .dice-btn").forEach(el => { el.disabled = ro; });
  const genBtn = $("#generate"); if (genBtn) genBtn.disabled = ro;
  const rollTraumaBtn = $("#rollTraumaBtn"); if (rollTraumaBtn) rollTraumaBtn.disabled = ro;
  const impBtn = $("#import"); if (impBtn) impBtn.disabled = isGM ? false : ro;
  const addBtn = $("#addItem"); if (addBtn) addBtn.disabled = ro;
  updateDamageButtons();
}

function updateField(key, value) {
  if (!character || isReadOnly()) return;
  character[key] = value;
  if (key === "physical" || key === "weaponLeftLoad" || key === "weaponRightLoad" || key === "armorLoad") {
    updateLoadSummary();
  }
  if (key === "blood") updateBloodIndicator();
  if (key === "portrait") updatePortraitPreview();
  if (key === "weaponLeftDie" || key === "weaponRightDie") updateDamageButtons();
  if (key === "name") updateGMPanel(lastParty);
  scheduleSave();
}

function render() {
  populatePortraitOptions();
  character = normalizeCharacter(character);
  $$("[data-field]").forEach(el => {
    const key = el.dataset.field;
    el.value = character[key] ?? "";
  });
  renderTraumas();
  renderCorruption();
  renderInventory();
  updateLoadSummary();
  updateBloodIndicator();
  updatePortraitPreview();
  updateDamageButtons();
  applyReadOnlyUI();
}

function renderTraumas() {
  const root = $("#traumas");
  if (!root) return;
  root.innerHTML = "";
  const ro = isReadOnly();
  character.traumas = Array.isArray(character.traumas) ? character.traumas.slice(0, 6) : Array(6).fill("");
  while (character.traumas.length < 6) character.traumas.push("");
  character.traumas.forEach((v, i) => {
    const row = document.createElement("label");
    row.className = "trauma-row";
    const n = document.createElement("span");
    n.textContent = String(i + 1).padStart(2, "0");
    const input = document.createElement("input");
    input.type = "text";
    input.value = v;
    input.placeholder = "Trauma...";
    input.disabled = ro;
    input.addEventListener("input", () => {
      if (isReadOnly()) return;
      character.traumas[i] = input.value;
      scheduleSave();
    });
    row.append(n, input);
    root.append(row);
  });
}

function rollRandomTrauma() {
  if (isReadOnly() || !character) return;
  const list = customTables.traumas.length ? customTables.traumas : DEFAULT_TRAUMAS;
  const idx = die(list.length) - 1;
  const traumaText = list[idx];
  const emptyIndex = character.traumas.findIndex(t => !String(t || "").trim());
  if (emptyIndex !== -1) {
    character.traumas[emptyIndex] = traumaText;
    renderTraumas();
    scheduleSave();
  }
  const detail = emptyIndex !== -1
    ? `${traumaText} (salvo no espaço ${String(emptyIndex + 1).padStart(2, "0")})`
    : `${traumaText} (todos os 6 espaços estão preenchidos)`;
  showDiceOverlay({
    label: `${getCurrentCharacterName()} — Trauma`,
    sides: list.length,
    finalDie: idx + 1,
    detail,
    isDamage: true
  });
  recordRoll({
    kind: "Trauma da Corrupção",
    formula: `D${list.length} (${idx + 1}) — ${traumaText}`,
    total: idx + 1,
    isDamage: true
  });
}

function renderCorruption() {
  const root = $("#corruption");
  if (!root) return;
  root.innerHTML = "";
  const ro = isReadOnly();
  for (let i = 1; i <= 36; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.disabled = ro;
    b.className = (i <= Number(character.corruption) ? "marked " : "") + (i % 6 === 0 ? "milestone" : "");
    b.textContent = "";
    b.setAttribute("aria-label", `Marca ${i}`);
    b.title = i % 6 === 0 ? `Marca ${i} (Trauma permanente)` : `Marca ${i}`;
    b.addEventListener("click", () => {
      if (isReadOnly()) return;
      character.corruption = i <= character.corruption ? i - 1 : i;
      renderCorruption();
      scheduleSave();
    });
    root.append(b);
  }
  const status = $("#corruptionStatus");
  if (status) status.textContent = `${character.corruption} / 36`;
}

function renderInventory() {
  const root = $("#inventory");
  if (!root) return;
  root.innerHTML = "";
  const ro = isReadOnly();
  character.inventory = Array.isArray(character.inventory) ? character.inventory : [];
  character.inventory.forEach((item, i) => {
    const row = document.createElement("div");
    row.className = "item-row";
    const num = document.createElement("span");
    num.className = "item-number";
    num.textContent = String(i + 1).padStart(2, "0");
    const name = document.createElement("input");
    name.value = item.name ?? "";
    name.placeholder = "Item da mochila";
    name.disabled = ro;
    name.addEventListener("input", () => {
      if (isReadOnly()) return;
      character.inventory[i].name = name.value;
      scheduleSave();
    });
    const load = document.createElement("input");
    load.value = item.load ?? "";
    load.placeholder = "Carga";
    load.disabled = ro;
    load.addEventListener("input", () => {
      if (isReadOnly()) return;
      character.inventory[i].load = load.value;
      updateLoadSummary();
      scheduleSave();
    });
    const toChestBtn = document.createElement("button");
    toChestBtn.type = "button";
    toChestBtn.className = "move-item-btn";
    toChestBtn.textContent = "→ Baú";
    toChestBtn.title = "Mover este item para o Baú do Abrigo";
    toChestBtn.hidden = ro;
    toChestBtn.addEventListener("click", async () => {
      if (isReadOnly()) return;
      const [moved] = character.inventory.splice(i, 1);
      shelterState.chest.push({ name: moved?.name ?? "", load: moved?.load ?? "" });
      renderInventory();
      updateLoadSummary();
      scheduleSave();
      syncShelterChange();
      if (viewingPlayerId === "shelter") renderShelterChest();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "×";
    remove.title = "Remover item";
    remove.disabled = ro;
    remove.addEventListener("click", () => {
      if (isReadOnly()) return;
      character.inventory.splice(i, 1);
      renderInventory();
      updateLoadSummary();
      scheduleSave();
    });
    row.append(num, name, load, toChestBtn, remove);
    root.append(row);
  });
}

function scheduleSave() {
  if (isReadOnly()) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveCharacter, 250);
}

async function saveCharacter() {
  if (!character || isReadOnly()) return;
  mySlots[activeSlotIndex] = character;
  try {
    localStorage.setItem(SLOTS_BACKUP_KEY, JSON.stringify(mySlots));
    if (inOwlbear) {
      await OBR.player.setMetadata({
        [NAMESPACE]: mySlots[0],
        [SLOTS_NAMESPACE]: mySlots
      });
      broadcast("CHAR_UPDATE", { character: normalizeCharacter(character) });
    }
  } catch (e) { console.error(e); }
}

async function loadCharacter() {
  try {
    let slots = null;
    const rawLocalSlots = localStorage.getItem(SLOTS_BACKUP_KEY);
    if (inOwlbear) {
      const meta = await OBR.player.getMetadata();
      if (Array.isArray(meta?.[SLOTS_NAMESPACE]) && meta[SLOTS_NAMESPACE].length) slots = meta[SLOTS_NAMESPACE];
      else if (meta?.[NAMESPACE]) slots = [meta[NAMESPACE]];
      if (!slots && rawLocalSlots) slots = JSON.parse(rawLocalSlots);
    } else if (rawLocalSlots) {
      slots = JSON.parse(rawLocalSlots);
    }
    if (Array.isArray(slots) && slots.length) {
      mySlots = slots.slice(0, MAX_CHARACTER_SLOTS).map(normalizeCharacter);
    } else {
      mySlots = [blankCharacter()];
    }
  } catch (e) {
    console.error(e);
    mySlots = [blankCharacter()];
  }
  activeSlotIndex = 0;
  cityBuyerSlotIndex = 0;
  chestTargetSlotIndex = 0;
  character = mySlots[0];
  render();
}

function selectPlayerTab(playerId, party) {
  if (isViewingSelf()) mySlots[activeSlotIndex] = character;
  viewingPlayerId = playerId;

  if (playerId === "players") { applyReadOnlyUI(); renderPlayersList(party); updateGMPanel(party); return; }
  if (playerId === "gm-notes") { applyReadOnlyUI(); renderGmNotes(); updateGMPanel(party); return; }
  if (playerId === "map") {
    if (!isGM) {
      viewingPlayerId = "self-0";
      activeSlotIndex = 0;
      character = mySlots[0] || blankCharacter();
      render();
      updateGMPanel(party);
      return;
    }
    applyReadOnlyUI();
    renderMapNotes();
    updateGMPanel(party);
    return;
  }
  if (playerId === "exploration") { applyReadOnlyUI(); renderExplorationNotes(); updateGMPanel(party); return; }
  if (playerId === "shelter") { applyReadOnlyUI(); renderShelter(); updateGMPanel(party); return; }
  if (playerId === "consulta") { applyReadOnlyUI(); renderConsulta(); updateGMPanel(party); return; }
  if (playerId === "rolls") { applyReadOnlyUI(); renderRolls(); updateGMPanel(party); return; }
  if (playerId === "creatures") { applyReadOnlyUI(); renderCreatures(); updateGMPanel(party); return; }
  if (playerId === "city") { applyReadOnlyUI(); renderCity(); updateGMPanel(party); return; }
  if (playerId === "dungeon") {
    if (!isGM) {
      viewingPlayerId = "self-0";
      activeSlotIndex = 0;
      character = mySlots[0] || blankCharacter();
      render();
      updateGMPanel(party);
      return;
    }
    applyReadOnlyUI();
    renderDungeon();
    updateGMPanel(party);
    return;
  }

  if (playerId === "self-0" || playerId === "self") {
    activeSlotIndex = 0;
    viewingPlayerId = "self-0";
    character = mySlots[0] || blankCharacter();
  } else if (playerId === "self-1") {
    activeSlotIndex = 1;
    character = mySlots[1] || blankCharacter();
  } else if (String(playerId).startsWith("saved::")) {
    const cid = String(playerId).replace("saved::", "");
    const found = savedCharacters.find(c => c.id === cid);
    character = normalizeCharacter(found);
    const infoEl = $("#gmViewingInfo");
    if (infoEl) infoEl.textContent = `Personagem salvo: ${character.name || "Sem nome"}`;
  } else if (String(playerId).includes("::")) {
    const [pid, slotStr] = String(playerId).split("::");
    const slotIdx = Number(slotStr) || 0;
    const target = (party || []).find(p => p.id === pid);
    const targetSlots = Array.isArray(target?.metadata?.[SLOTS_NAMESPACE])
      ? target.metadata[SLOTS_NAMESPACE]
      : [target?.metadata?.[NAMESPACE]];
    character = normalizeCharacter(targetSlots[slotIdx]);
    const infoEl = $("#gmViewingInfo");
    if (infoEl) infoEl.textContent = `Jogador: ${target?.name || "Desconhecido"} (Ficha ${slotIdx + 1})`;
  }
  render();
  updateGMPanel(party);
}

function updateGMPanel(party) {
  const panel = $("#gmPanel");
  const tabsRoot = $("#gmTabs");
  if (!panel || !tabsRoot) return;

  panel.hidden = false;
  const previous = viewingPlayerId;
  tabsRoot.innerHTML = "";

  if ((previous === "gm-notes" || previous === "creatures" || previous === "players" || previous === "dungeon" || previous === "map") && !isGM) {
    viewingPlayerId = "self-0";
    activeSlotIndex = 0;
    character = mySlots[0] || blankCharacter();
    render();
  } else if (previous === "city" && !isGM && !cityState.enabled) {
    viewingPlayerId = "self-0";
    activeSlotIndex = 0;
    character = mySlots[0] || blankCharacter();
    render();
  } else if (isGM && (previous === "self" || previous === "self-0" || previous === "self-1")) {
    viewingPlayerId = "dungeon";
  }

  const createTab = (id, label, icon = "") => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = "gm-tab" + (viewingPlayerId === id ? " active" : "");
    btn.setAttribute("aria-selected", viewingPlayerId === id ? "true" : "false");
    if (icon) {
      const iconEl = document.createElement("span");
      iconEl.className = "gm-tab-icon";
      iconEl.textContent = icon;
      btn.append(iconEl);
    }
    btn.append(document.createTextNode(label));
    btn.addEventListener("click", async () => {
      if (id === viewingPlayerId) return;
      if (inOwlbear) {
        try {
          lastParty = await OBR.party.getPlayers();
          selectPlayerTab(id, lastParty);
          return;
        } catch (e) { console.error(e); }
      }
      selectPlayerTab(id, lastParty);
    });
    return btn;
  };

  tabsRoot.append(createTab("consulta", "Regras", "⛧"));

  if (isGM) {
    tabsRoot.append(createTab("gm-notes", "Arauto", "☾"));
    tabsRoot.append(createTab("map", "Mapa", "◈"));
    tabsRoot.append(createTab("dungeon", "Masmorra", "⌛︎"));
    tabsRoot.append(createTab("creatures", "Criaturas", "𓆣"));
  }

  tabsRoot.append(createTab("rolls", "Ações", "⚂"));

  if (isGM) {
    tabsRoot.append(createTab("players", "Jogadores", "🗡"));
  } else {
    mySlots.forEach((slot, idx) => {
      const tabId = `self-${idx}`;
      const label = (slot?.name && slot.name.trim()) ? slot.name.trim() : `Ficha ${idx + 1}`;
      tabsRoot.append(createTab(tabId, label, "🗡"));
    });
    if (mySlots.length < MAX_CHARACTER_SLOTS) {
      const addSlotBtn = document.createElement("button");
      addSlotBtn.type = "button";
      addSlotBtn.className = "gm-tab gm-tab-add";
      addSlotBtn.textContent = "+ Ficha";
      addSlotBtn.title = "Criar segunda ficha de personagem";
      addSlotBtn.addEventListener("click", () => {
        if (mySlots.length >= MAX_CHARACTER_SLOTS) return;
        mySlots.push(blankCharacter());
        activeSlotIndex = mySlots.length - 1;
        viewingPlayerId = `self-${activeSlotIndex}`;
        character = mySlots[activeSlotIndex];
        saveCharacter();
        render();
        updateGMPanel(lastParty);
      });
      tabsRoot.append(addSlotBtn);
    }
  }

  tabsRoot.append(createTab("exploration", "Exploração", "⌖"));
  tabsRoot.append(createTab("shelter", "Abrigo", "🏠︎"));

  if (isGM || cityState.enabled) {
    tabsRoot.append(createTab("city", "Cidade", "⛪︎"));
  }
}

// ===== Modais =====
function openPurchaseHistoryModal(charName, history) {
  const modal = $("#purchaseModal");
  const titleEl = $("#purchaseModalTitle");
  const bodyEl = $("#purchaseModalBody");
  if (!modal || !titleEl || !bodyEl) return;
  titleEl.textContent = `Histórico de Compras — ${charName}`;
  bodyEl.innerHTML = "";
  if (!Array.isArray(history) || !history.length) {
    bodyEl.innerHTML = `<div class="players-empty">Nenhuma compra registrada para este personagem.</div>`;
  } else {
    history.forEach(entry => {
      const row = document.createElement("div");
      row.className = "purchase-history-row";
      const top = document.createElement("div");
      top.className = "purchase-history-top";
      const when = entry.time ? new Date(entry.time).toLocaleString("pt-BR") : "";
      const timeSpan = document.createElement("span");
      timeSpan.textContent = when;
      const totalSpan = document.createElement("strong");
      totalSpan.textContent = `-${entry.total ?? 0} ouro`;
      top.append(timeSpan, totalSpan);
      const desc = document.createElement("div");
      desc.className = "purchase-history-desc";
      desc.textContent = Array.isArray(entry.items) ? entry.items.join(", ") : String(entry.items || "");
      row.append(top, desc);
      bodyEl.append(row);
    });
  }
  modal.hidden = false;
}

const purchaseModalEl = $("#purchaseModal");
const closePurchaseModalBtn = $("#closePurchaseModalBtn");
if (purchaseModalEl) purchaseModalEl.addEventListener("click", () => { purchaseModalEl.hidden = true; });
if (closePurchaseModalBtn && purchaseModalEl) closePurchaseModalBtn.addEventListener("click", () => { purchaseModalEl.hidden = true; });

function getActiveCharacterIds() {
  const ids = new Set();
  (mySlots || []).forEach(s => { if (s?.id) ids.add(s.id); });
  (lastParty || []).forEach(p => {
    const slots = Array.isArray(p?.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
      ? p.metadata[SLOTS_NAMESPACE]
      : [p?.metadata?.[NAMESPACE]];
    slots.forEach(s => { if (s?.id && String(s.name || "").trim()) ids.add(s.id); });
  });
  return ids;
}

function openRecoverModal(list) {
  const modal = $("#recoverModal");
  const body = $("#recoverModalBody");
  if (!modal || !body) return;
  body.innerHTML = "";
  const activeIds = getActiveCharacterIds();
  const inactiveList = (Array.isArray(list) ? list : [])
    .map(normalizeCharacter)
    .filter(c => String(c.name || "").trim() && !activeIds.has(c.id));

  if (!inactiveList.length) {
    body.innerHTML = `<div class="players-empty">Nenhum personagem inativo disponível na sessão do Mestre.</div>`;
  } else {
    inactiveList.forEach(sheet => {
      const row = document.createElement("div");
      row.className = "purchase-history-row recover-row";
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = sheet.name;
      const meta = document.createElement("div");
      meta.className = "player-card-owner";
      meta.textContent = `Nv ${sheet.level || 1} • FÍS ${sheet.physical} • AGI ${sheet.agility} • VON ${sheet.will} • Sangue ${sheet.blood}/${sheet.bloodMax}`;
      info.append(title, meta);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "small-button primary";
      btn.textContent = "Carregar";
      btn.addEventListener("click", () => {
        if (!confirm(`Carregar "${sheet.name}" nesta ficha?`)) return;
        character = normalizeCharacter(sheet);
        mySlots[activeSlotIndex] = character;
        modal.hidden = true;
        render();
        saveCharacter();
        updateGMPanel(lastParty);
      });
      row.append(info, btn);
      body.append(row);
    });
  }
  modal.hidden = false;
}

const recoverModalEl = $("#recoverModal");
const closeRecoverModalBtn = $("#closeRecoverModalBtn");
if (recoverModalEl) recoverModalEl.addEventListener("click", () => { recoverModalEl.hidden = true; });
if (closeRecoverModalBtn && recoverModalEl) closeRecoverModalBtn.addEventListener("click", () => { recoverModalEl.hidden = true; });

// ===== Aba Jogadores (Ativos + Inativos da Sessão) =====
function renderPlayersList(party) {
  const list = $("#playersList");
  if (!list) return;
  const effectiveParty = Array.isArray(party) ? party : lastParty;
  const otherPlayers = effectiveParty.filter(p => p.id !== myPlayerId);

  savedCharacters = savedCharacters.filter(c => String(c?.name || "").trim());

  const activeById = new Map();
  otherPlayers.forEach(p => {
    const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
      ? p.metadata[SLOTS_NAMESPACE]
      : [p.metadata?.[NAMESPACE]];
    slots.forEach((rawSheet, idx) => {
      const sheet = normalizeCharacter(rawSheet);
      if (String(sheet.name || "").trim()) {
        upsertSavedCharacter(sheet);
        activeById.set(sheet.id, { sheet, ownerName: p.name || "Jogador", playerId: p.id, slotIdx: idx });
      }
    });
  });

  if (!savedCharacters.length && !activeById.size) {
    list.innerHTML = `<div class="players-empty">Nenhum personagem na sessão ainda.</div>`;
    return;
  }

  list.innerHTML = "";
  const combined = savedCharacters.map(sc => {
    const activeInfo = activeById.get(sc.id);
    return {
      sheet: activeInfo ? activeInfo.sheet : sc,
      isActive: Boolean(activeInfo),
      ownerName: activeInfo ? activeInfo.ownerName : "Ausente / Offline",
      openId: activeInfo ? `${activeInfo.playerId}::${activeInfo.slotIdx}` : `saved::${sc.id}`
    };
  });

  combined.sort((a, b) => Number(b.isActive) - Number(a.isActive));

  combined.forEach(({ sheet, isActive, ownerName, openId }) => {
    const charName = (sheet.name && sheet.name.trim()) ? sheet.name.trim() : "Desgraçado sem nome";
    const { excess, armorPenalty } = getLoadMetrics(sheet);
    const fmtExcess = Number.isInteger(excess) ? excess : Number(excess.toFixed(1));

    const card = document.createElement("div");
    card.className = "player-card" + (isActive ? " active-player" : " inactive-player");

    const info = document.createElement("div");
    info.className = "player-card-info";

    const topRow = document.createElement("div");
    topRow.className = "player-card-top-row";
    const charEl = document.createElement("div");
    charEl.className = "player-card-char";
    charEl.textContent = charName;

    const statusBadge = document.createElement("span");
    statusBadge.className = "player-status-badge " + (isActive ? "online" : "offline");
    statusBadge.textContent = isActive ? "Ativo" : "Inativo";
    topRow.append(charEl, statusBadge);

    const ownerEl = document.createElement("div");
    ownerEl.className = "player-card-owner";
    ownerEl.textContent = `Jogador: ${ownerName}`;

    const statsEl = document.createElement("div");
    statsEl.className = "player-card-stats";
    const addPill = (text, isPenalty = false) => {
      const pill = document.createElement("span");
      pill.className = "player-stat-pill" + (isPenalty ? " penalty" : "");
      pill.textContent = text;
      statsEl.append(pill);
    };

    addPill(`Nv ${sheet.level || 1}`);
    addPill(`FÍS ${sheet.physical}`);
    addPill(`AGI ${sheet.agility}`);
    addPill(`VON ${sheet.will}`);
    addPill(`Sangue ${sheet.blood}/${sheet.bloodMax}`);
    addPill(`RD ${sheet.armorRd || 0}`);
    addPill(`Corrupção ${sheet.corruption}/36`);
    if (excess > 0) addPill(`Carga -${fmtExcess}`, true);
    if (armorPenalty > 0) addPill(`Arm. Carga 3+ -1 AGI`, true);

    info.append(topRow, ownerEl, statsEl);

    const filledTraumas = (sheet.traumas || []).map(t => String(t || "").trim()).filter(Boolean);
    if (filledTraumas.length) {
      const traumasEl = document.createElement("div");
      traumasEl.className = "player-card-traumas";
      const label = document.createElement("span");
      label.className = "player-traumas-label";
      label.textContent = "Traumas:";
      traumasEl.append(label);
      filledTraumas.forEach(tr => {
        const item = document.createElement("div");
        item.className = "player-trauma-item";
        item.textContent = `• ${tr}`;
        traumasEl.append(item);
      });
      info.append(traumasEl);
    }

    const actions = document.createElement("div");
    actions.className = "player-card-actions";

    const historyBtn = document.createElement("button");
    historyBtn.type = "button";
    historyBtn.className = "small-button";
    const count = Array.isArray(sheet.purchaseHistory) ? sheet.purchaseHistory.length : 0;
    historyBtn.textContent = `Compras (${count})`;
    historyBtn.addEventListener("click", () => openPurchaseHistoryModal(charName, sheet.purchaseHistory));

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "small-button primary";
    openBtn.textContent = "Abrir ficha →";
    openBtn.addEventListener("click", () => selectPlayerTab(openId, lastParty));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "small-button danger-outline";
    delBtn.textContent = "Excluir";
    delBtn.title = "Remover este personagem da sessão do Mestre";
    delBtn.addEventListener("click", () => {
      if (!isGM) return;
      if (!confirm(`Excluir "${charName}" da sessão do Mestre?`)) return;
      savedCharacters = savedCharacters.filter(c => c.id !== sheet.id);
      scheduleSaveGmSession();
      broadcastSharedStateToAll();
      renderPlayersList(lastParty);
    });

    actions.append(historyBtn, openBtn, delBtn);
    card.append(info, actions);
    list.append(card);
  });
}

// ===== Aba Masmorra =====
function normalizeDungeon(raw) {
  if (!raw || typeof raw !== "object") {
    return { turn: 0, torchRemaining: 6, encounterChance: 6, marchOrder: [], marchColumns: 1 };
  }
  return {
    turn: Math.max(0, Number(raw.turn) || 0),
    torchRemaining: Math.max(0, Math.min(6, raw.torchRemaining !== undefined ? Number(raw.torchRemaining) : 6)),
    encounterChance: Math.max(2, Math.min(100, Number(raw.encounterChance) || 6)),
    marchColumns: raw.marchColumns === 2 ? 2 : 1,
    marchOrder: Array.isArray(raw.marchOrder)
      ? raw.marchOrder.map(m => ({ id: m?.id || genId(), name: typeof m?.name === "string" ? m.name : "" }))
      : []
  };
}

function formatDungeonTime(turns) {
  const totalMin = turns * 10;
  return `${totalMin} min (${Math.floor(totalMin / 60)}h ${String(totalMin % 60).padStart(2, "0")}min)`;
}

function renderDungeon() {
  const turnEl = $("#dungeonTurnValue"), timeEl = $("#dungeonTimeElapsed"), torchEl = $("#dungeonTorchValue"), torchBlock = $("#dungeonTorchBlock");
  const encEl = $("#dungeonEncounterValue"), encBlock = $("#dungeonEncounterBlock"), encChanceIn = $("#dungeonEncounterChanceInput"), encBtn = $("#dungeonRollEncounterBtn");
  const restEl = $("#dungeonRestValue"), restBlock = $("#dungeonRestBlock"), alertsEl = $("#dungeonAlerts"), marchList = $("#dungeonMarchList"), colsBtn = $("#dungeonToggleColsBtn");

  const t = dungeonState.turn, torch = dungeonState.torchRemaining, chance = Math.max(2, Number(dungeonState.encounterChance) || 6);
  const encDue = t > 0 && t % 2 === 0, encIn = encDue ? 0 : (2 - (t % 2));
  const restDue = t > 0 && t % 6 === 0, restIn = restDue ? 0 : (6 - (t % 6));

  if (turnEl) turnEl.textContent = String(t);
  if (timeEl) timeEl.textContent = formatDungeonTime(t);
  if (torchEl) torchEl.textContent = `${torch} / 6`;
  if (torchBlock) { torchBlock.classList.toggle("alert-red", torch === 0); torchBlock.classList.toggle("alert-yellow", torch === 1); }
  if (encEl) encEl.textContent = encDue ? "RODAR AGORA!" : `Em ${encIn} turno(s)`;
  if (encBlock) encBlock.classList.toggle("alert-yellow", encDue);
  if (encChanceIn && document.activeElement !== encChanceIn) encChanceIn.value = String(chance);
  if (encBtn) encBtn.textContent = `Testar (1D${chance})`;
  if (restEl) restEl.textContent = restDue ? "PAUSA AGORA!" : `Em ${restIn} turno(s)`;
  if (restBlock) restBlock.classList.toggle("alert-yellow", restDue);
  if (colsBtn) { colsBtn.textContent = dungeonState.marchColumns === 2 ? "1 coluna" : "Em duplas (2 col.)"; colsBtn.disabled = !isGM; }

  if (alertsEl) {
    const msgs = [];
    if (torch === 0) msgs.push({ text: "Tocha apagou! O grupo está na escuridão.", danger: true });
    else if (torch === 1) msgs.push({ text: "Tocha está no fim (1 turno restante).", danger: false });
    if (encDue) msgs.push({ text: `Hora do teste de encontro (1 em ${chance}).`, danger: false });
    if (restDue) msgs.push({ text: "Hora da pausa para descanso (a cada 6 turnos / 1 hora).", danger: false });
    if (msgs.length) {
      alertsEl.innerHTML = "";
      msgs.forEach(m => { const div = document.createElement("div"); div.className = "dungeon-alert-item" + (m.danger ? " danger" : ""); div.textContent = m.text; alertsEl.append(div); });
      alertsEl.hidden = false;
    } else { alertsEl.innerHTML = ""; alertsEl.hidden = true; }
  }

  ["#dungeonResetTurnsBtn", "#dungeonPrevTurnBtn", "#dungeonNextTurnBtn", "#dungeonRelightTorchBtn", "#dungeonRollEncounterBtn", "#dungeonEncounterChanceInput", "#dungeonSyncPartyBtn", "#dungeonAddMarchBtn"].forEach(sel => {
    const el = $(sel); if (el) el.disabled = !isGM;
  });

  if (!marchList) return;
  marchList.classList.toggle("two-cols", dungeonState.marchColumns === 2);
  marchList.innerHTML = "";
  if (!dungeonState.marchOrder.length) {
    marchList.innerHTML = `<div class="dungeon-march-empty">Nenhum personagem na ordem de marcha. Clique em "Sincronizar jogadores" ou "+ Adicionar".</div>`;
    return;
  }

  dungeonState.marchOrder.forEach((entry, idx) => {
    const row = document.createElement("div"); row.className = "dungeon-march-row";
    const pos = document.createElement("span"); pos.className = "dungeon-march-pos"; pos.textContent = String(idx + 1);
    const nameIn = document.createElement("input"); nameIn.type = "text"; nameIn.value = entry.name; nameIn.placeholder = "Nome do personagem"; nameIn.disabled = !isGM;
    nameIn.addEventListener("input", () => { entry.name = nameIn.value; scheduleSaveGmSession(); });
    row.append(pos, nameIn);
    if (isGM) {
      const upBtn = document.createElement("button"); upBtn.type = "button"; upBtn.className = "small-button march-ctrl-btn"; upBtn.textContent = "▲"; upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", () => { if (idx === 0) return; const arr = dungeonState.marchOrder; [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]; renderDungeon(); scheduleSaveGmSession(); });
      const downBtn = document.createElement("button"); downBtn.type = "button"; downBtn.className = "small-button march-ctrl-btn"; downBtn.textContent = "▼"; downBtn.disabled = idx === dungeonState.marchOrder.length - 1;
      downBtn.addEventListener("click", () => { const arr = dungeonState.marchOrder; if (idx >= arr.length - 1) return; [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]]; renderDungeon(); scheduleSaveGmSession(); });
      const rmBtn = document.createElement("button"); rmBtn.type = "button"; rmBtn.className = "remove march-ctrl-btn"; rmBtn.textContent = "×";
      rmBtn.addEventListener("click", () => { dungeonState.marchOrder = dungeonState.marchOrder.filter(x => x.id !== entry.id); renderDungeon(); scheduleSaveGmSession(); });
      row.append(upBtn, downBtn, rmBtn);
    }
    marchList.append(row);
  });
}

const dChanceIn = $("#dungeonEncounterChanceInput");
if (dChanceIn) dChanceIn.addEventListener("input", () => {
  if (!isGM) return;
  const val = Math.max(2, Math.min(100, Number(dChanceIn.value) || 6));
  dungeonState.encounterChance = val;
  const encBtn = $("#dungeonRollEncounterBtn");
  if (encBtn) encBtn.textContent = `Testar (1D${val})`;
  scheduleSaveGmSession();
});
const dNextBtn = $("#dungeonNextTurnBtn");
if (dNextBtn) dNextBtn.addEventListener("click", () => { if (!isGM) return; dungeonState.turn += 1; if (dungeonState.torchRemaining > 0) dungeonState.torchRemaining -= 1; renderDungeon(); scheduleSaveGmSession(); });
const dPrevBtn = $("#dungeonPrevTurnBtn");
if (dPrevBtn) dPrevBtn.addEventListener("click", () => { if (!isGM || dungeonState.turn <= 0) return; dungeonState.turn -= 1; if (dungeonState.torchRemaining < 6) dungeonState.torchRemaining += 1; renderDungeon(); scheduleSaveGmSession(); });
const dResetBtn = $("#dungeonResetTurnsBtn");
if (dResetBtn) dResetBtn.addEventListener("click", () => { if (!isGM || !confirm("Zerar contador de turnos e recarregar a tocha (6/6)?")) return; dungeonState.turn = 0; dungeonState.torchRemaining = 6; renderDungeon(); scheduleSaveGmSession(); });
const dRelightBtn = $("#dungeonRelightTorchBtn");
if (dRelightBtn) dRelightBtn.addEventListener("click", () => { if (!isGM) return; dungeonState.torchRemaining = 6; renderDungeon(); scheduleSaveGmSession(); });
const dRollEncBtn = $("#dungeonRollEncounterBtn");
if (dRollEncBtn) dRollEncBtn.addEventListener("click", () => {
  if (!isGM) return;
  const chance = Math.max(2, Math.min(100, Number(dungeonState.encounterChance) || 6));
  const rolled = die(chance);
  showDiceOverlay({ label: `Teste de Encontro (1 em ${chance})`, sides: chance, finalDie: rolled, detail: rolled === 1 ? `D${chance} = 1 — ENCONTRO!` : `D${chance} = ${rolled} — Nenhum encontro.`, isDamage: rolled === 1 });
});
const dToggleColsBtn = $("#dungeonToggleColsBtn");
if (dToggleColsBtn) dToggleColsBtn.addEventListener("click", () => { if (!isGM) return; dungeonState.marchColumns = dungeonState.marchColumns === 2 ? 1 : 2; renderDungeon(); scheduleSaveGmSession(); });
const dSyncBtn = $("#dungeonSyncPartyBtn");
if (dSyncBtn) dSyncBtn.addEventListener("click", async () => {
  if (!isGM) return;
  if (inOwlbear) { try { lastParty = await OBR.party.getPlayers(); } catch (e) { console.error(e); } }
  const existingNames = new Set(dungeonState.marchOrder.map(m => m.name.toLowerCase().trim()));
  const activePlayers = (lastParty || []).filter(p => p.id !== myPlayerId);
  activePlayers.forEach(p => {
    const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
      ? p.metadata[SLOTS_NAMESPACE]
      : [p.metadata?.[NAMESPACE]];
    slots.forEach(rawSheet => {
      const sheet = normalizeCharacter(rawSheet);
      const name = String(sheet.name || "").trim();
      if (name && !existingNames.has(name.toLowerCase())) {
        dungeonState.marchOrder.push({ id: genId(), name });
        existingNames.add(name.toLowerCase());
      }
    });
  });
  renderDungeon(); scheduleSaveGmSession();
});
const dAddMarchBtn = $("#dungeonAddMarchBtn");
if (dAddMarchBtn) dAddMarchBtn.addEventListener("click", () => { if (!isGM) return; dungeonState.marchOrder.push({ id: genId(), name: "" }); renderDungeon(); scheduleSaveGmSession(); });

// ===== Ações da Ficha =====
const deleteSlotBtn = $("#deleteSlotBtn");
if (deleteSlotBtn) {
  deleteSlotBtn.addEventListener("click", () => {
    if (isReadOnly() || mySlots.length <= 1) return;
    const name = (character?.name && character.name.trim()) ? character.name.trim() : `Ficha ${activeSlotIndex + 1}`;
    if (!confirm(`Excluir permanentemente "${name}"?`)) return;
    mySlots.splice(activeSlotIndex, 1);
    activeSlotIndex = 0;
    cityBuyerSlotIndex = 0;
    chestTargetSlotIndex = 0;
    viewingPlayerId = "self-0";
    character = mySlots[0];
    saveCharacter();
    render();
    updateGMPanel(lastParty);
  });
}

const restoreBackupBtn = $("#restoreBackupBtn");
if (restoreBackupBtn) {
  restoreBackupBtn.addEventListener("click", () => {
    if (isReadOnly()) return;
    if (inOwlbear && !isGM) broadcast("REQUEST_SYNC", {});
    openRecoverModal(savedCharacters);
  });
}

const restoreGmSessionBtn = $("#restoreGmSessionBtn");
if (restoreGmSessionBtn) {
  restoreGmSessionBtn.addEventListener("click", async () => {
    if (!isGM) return;
    try {
      const raw = localStorage.getItem(GM_SESSION_BACKUP_KEY);
      if (!raw) { alert("Nenhum backup local da sessão do mestre foi encontrado."); return; }
      const data = JSON.parse(raw);
      const when = data.savedAt ? new Date(data.savedAt).toLocaleString("pt-BR") : "";
      if (!confirm(`Restaurar o backup local da sessão${when ? ` de ${when}` : ""}?`)) return;
      applySessionPayload(data);
      await saveGmSession();
      broadcastSharedStateToAll();
      updateGMPanel(lastParty);
      if (viewingPlayerId === "gm-notes") renderGmNotes();
      if (viewingPlayerId === "map") renderMapNotes();
      if (viewingPlayerId === "exploration") renderExplorationNotes();
      if (viewingPlayerId === "creatures") renderCreatures();
      if (viewingPlayerId === "shelter") renderShelter();
      if (viewingPlayerId === "city") renderCity();
      if (viewingPlayerId === "dungeon") renderDungeon();
      if (viewingPlayerId === "players") renderPlayersList(lastParty);
    } catch (e) { alert("Não foi possível restaurar a sessão: " + e.message); }
  });
}

const saveAllPlayersBtn = $("#saveAllPlayersBtn");
if (saveAllPlayersBtn) {
  saveAllPlayersBtn.addEventListener("click", () => {
    if (!isGM || !savedCharacters.length) { alert("Nenhum personagem salvo na sessão."); return; }
    savedCharacters.forEach(c => {
      const normalized = normalizeCharacter(c);
      const safeCharName = sanitizeFilename(normalized.name || "Desgracado");
      const blob = new Blob([JSON.stringify({ game: "DEMONO", version: 4, character: normalized }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Demono-Personagem-${safeCharName}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  });
}

function generate() {
  if (isReadOnly()) return;
  if (character && (character.name || character.inventory.length) && !confirm("Sortear outro desgraçado vai substituir a ficha atual. Continuar?")) return;
  character = generatedCharacter();
  mySlots[activeSlotIndex] = character;
  render();
  saveCharacter();
  updateGMPanel(lastParty);
}

async function exportCharacter() {
  if (isGM) {
    const payload = buildSessionPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Demono-Sessao_Mestre.json";
    a.click();
    URL.revokeObjectURL(url);
    return;
  }
  if (!character) return;
  const safeName = sanitizeFilename(character.name || "desgracado");
  const blob = new Blob([JSON.stringify({ game: "DEMONO", version: 2, character }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Demono-${safeName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importCharacter(file) {
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(reader.result);
      if (isGM && (data?.type === "gm-session" || data?.type === "gm-archive")) {
        if (!confirm("Importar esta sessão do Mestre? Isso substituirá as abas e personagens da sessão atual.")) return;
        applySessionPayload(data);
        await saveGmSession();
        broadcastSharedStateToAll();
        updateGMPanel(lastParty);
        if (viewingPlayerId === "gm-notes") renderGmNotes();
        if (viewingPlayerId === "map") renderMapNotes();
        if (viewingPlayerId === "exploration") renderExplorationNotes();
        if (viewingPlayerId === "creatures") renderCreatures();
        if (viewingPlayerId === "shelter") renderShelter();
        if (viewingPlayerId === "city") renderCity();
        if (viewingPlayerId === "dungeon") renderDungeon();
        if (viewingPlayerId === "players") renderPlayersList(lastParty);
        return;
      }
      if (isReadOnly()) return;
      const c = data.character || data;
      if (!c || typeof c !== "object") throw new Error("Formato de ficha não reconhecido");
      if (!confirm("Importar esta ficha e substituir o personagem atual?")) return;
      character = normalizeCharacter(c);
      mySlots[activeSlotIndex] = character;
      render();
      saveCharacter();
      updateGMPanel(lastParty);
    } catch (e) { alert("Não consegui importar este arquivo: " + e.message); }
  };
  reader.readAsText(file);
}

$$("[data-field]").forEach(el => {
  el.addEventListener("input", () => updateField(el.dataset.field, el.type === "number" ? Number(el.value) : el.value));
  if (el.tagName === "SELECT") el.addEventListener("change", () => updateField(el.dataset.field, el.value));
});

const rollLeftDmgBtn = $("#rollLeftDmgBtn");
if (rollLeftDmgBtn) rollLeftDmgBtn.addEventListener("click", () => rollDamage(Number(character?.weaponLeftDie) || 2, "Mão esquerda"));
const rollRightDmgBtn = $("#rollRightDmgBtn");
if (rollRightDmgBtn) rollRightDmgBtn.addEventListener("click", () => rollDamage(Number(character?.weaponRightDie) || 2, "Mão direita"));

$("#generate").addEventListener("click", generate);
const rollTraumaBtn = $("#rollTraumaBtn");
if (rollTraumaBtn) rollTraumaBtn.addEventListener("click", rollRandomTrauma);
$("#export").addEventListener("click", exportCharacter);
$("#import").addEventListener("click", () => { if (!isGM && isReadOnly()) return; $("#fileInput").click(); });
$("#fileInput").addEventListener("change", e => { if (e.target.files[0]) importCharacter(e.target.files[0]); e.target.value = ""; });
$("#addItem").addEventListener("click", () => {
  if (isReadOnly()) return;
  character.inventory.push({ name: "", load: "" });
  renderInventory();
  updateLoadSummary();
  scheduleSave();
});

// ===== Mensagens de Sincronização (Broadcast) =====
function handleSyncMessage(event) {
  const { type, payload, senderId } = event?.data || {};
  if (!type) return;

  if (type === "REQUEST_SYNC") {
    if (isGM) broadcastSharedStateToAll();
    return;
  }

  if (senderId === myPlayerId && type !== "FULL_SYNC") return;

  if (type === "FULL_SYNC") {
    if (isGM) return;
    if (payload.shelter) { shelterState = normalizeShelter(payload.shelter); if (viewingPlayerId === "shelter") renderShelter(); }
    if (payload.exploration) { explorationState = normalizeLinkedBoard(payload.exploration, "exp-default", "Descobertas"); if (viewingPlayerId === "exploration") renderExplorationNotes(); }
    if (payload.tables) { customTables = normalizeTables(payload.tables); populateTablesEditor(); }
    if (payload.city) {
      cityState = normalizeCity(payload.city);
      updateGMPanel(lastParty);
      if (viewingPlayerId === "city") renderCity();
    }
    if (Array.isArray(payload.rolls)) { rollHistory = payload.rolls.slice(0, MAX_ROLL_HISTORY); if (viewingPlayerId === "rolls") renderRolls(); }
    if (Array.isArray(payload.savedCharacters)) { savedCharacters = payload.savedCharacters.map(normalizeCharacter).filter(c => String(c.name || "").trim()); }
    return;
  }

  if (type === "NEW_ROLL" && payload.entry) {
    if (!rollHistory.some(r => r.id === payload.entry.id)) {
      rollHistory = [payload.entry, ...rollHistory].slice(0, MAX_ROLL_HISTORY);
      if (viewingPlayerId === "rolls") renderRolls();
      if (isGM) scheduleSaveGmSession();
    }
    return;
  }

  if (type === "CLEAR_ROLLS") {
    rollHistory = [];
    if (viewingPlayerId === "rolls") renderRolls();
    if (isGM) scheduleSaveGmSession();
    return;
  }

  if (type === "SHELTER_UPDATE" && payload.shelter) {
    shelterState = normalizeShelter(payload.shelter);
    if (viewingPlayerId === "shelter") renderShelter();
    if (isGM) scheduleSaveGmSession();
    return;
  }

  if (type === "EXPLORATION_UPDATE" && payload.exploration) {
    explorationState = normalizeLinkedBoard(payload.exploration, "exp-default", "Descobertas");
    if (viewingPlayerId === "exploration") renderExplorationNotes();
    if (isGM) scheduleSaveGmSession();
    return;
  }

  if (type === "CHAR_UPDATE" && payload.character && isGM) {
    upsertSavedCharacter(payload.character);
    scheduleSaveGmSession();
    if (viewingPlayerId === "players") renderPlayersList(lastParty);
  }
}

// ===== Inicialização Owlbear =====
if (OBR.isAvailable) {
  OBR.onReady(async () => {
    inOwlbear = true;
    myPlayerId = await OBR.player.getId();
    const role = await OBR.player.getRole();
    isGM = role === "GM";

    if (OBR.broadcast?.onMessage) OBR.broadcast.onMessage(SYNC_CHANNEL, handleSyncMessage);

    await loadConsulta();
    await loadCharacter();

    if (isGM) {
      await loadGmSession();
      viewingPlayerId = "dungeon";
      lastParty = await OBR.party.getPlayers();
      updateGMPanel(lastParty);
      applyReadOnlyUI();
      renderDungeon();
      broadcastSharedStateToAll();
      OBR.party.onChange(players => {
        lastParty = players;
        updateGMPanel(lastParty);
        if (viewingPlayerId === "players") renderPlayersList(lastParty);
      });
    } else {
      viewingPlayerId = "self-0";
      updateGMPanel(lastParty);
      applyReadOnlyUI();
      broadcast("REQUEST_SYNC", {});
    }

    registerMapContextMenus();

    if (OBR.room?.onMetadataChange) {
      OBR.room.onMetadataChange(meta => {
        if (typeof meta?.[CONSULTA_NAMESPACE] === "string") {
          consultaMarkdown = meta[CONSULTA_NAMESPACE];
          if (viewingPlayerId === "consulta" && !consultaEditing) renderConsulta();
        }
      });
    }
  });
} else {
  loadConsulta().then(() => {
    loadCharacter();
    viewingPlayerId = "self-0";
    updateGMPanel(lastParty);
    applyReadOnlyUI();
  });
}

// ===== Aba Cidade =====
function normalizeCity(raw) {
  if (!raw || typeof raw !== "object") {
    return { enabled: true, catalog: [...DEFAULT_CITY_CATALOG], shops: createDefaultShops() };
  }
  const catalog = Array.isArray(raw.catalog) && raw.catalog.length ? raw.catalog.map(s => String(s || "").trim()).filter(Boolean) : [...DEFAULT_CITY_CATALOG];
  const shops = Array.isArray(raw.shops)
    ? raw.shops.map(s => ({
        id: s?.id || genId(),
        name: typeof s?.name === "string" && s.name.trim() ? s.name.trim() : "Comércio",
        desc: typeof s?.desc === "string" ? s.desc : "",
        category: typeof s?.category === "string" ? s.category : "",
        visible: s?.visible === true || s?.visible === "true",
        items: Array.isArray(s?.items) ? s.items.map(it => ({
          id: it?.id || genId(),
          name: typeof it?.name === "string" ? it.name : "",
          price: Math.max(0, Number(it?.price) || 0),
          load: typeof it?.load === "string" ? it.load : (it?.load ?? ""),
          type: it?.type === "servico" ? "servico" : "item"
        })) : []
      }))
    : createDefaultShops();
  return { enabled: raw.enabled === true || raw.enabled === "true", catalog, shops };
}

function syncCityChange() {
  if (!isGM) return;
  scheduleSaveGmSession();
  broadcastSharedStateToAll();
}

function getCityCartDetails() {
  const validIds = new Set(), entries = [];
  let total = 0, count = 0;
  cityState.shops.forEach(shop => {
    shop.items.forEach(item => {
      validIds.add(item.id);
      const qty = Number(cityCart[item.id]) || 0;
      if (qty > 0) { entries.push({ shopName: shop.name, item, qty }); total += item.price * qty; count += qty; }
    });
  });
  Object.keys(cityCart).forEach(id => { if (!validIds.has(id)) delete cityCart[id]; });
  return { entries, total, count };
}

function updateCityBuyerSelector() {
  const wrap = $("#cityBuyerWrap"), select = $("#cityBuyerSelect"), goldBadge = $("#cityPlayerGold");
  if (isGM) { if (wrap) wrap.hidden = true; if (goldBadge) goldBadge.hidden = true; return; }
  if (!mySlots.length) return;
  if (cityBuyerSlotIndex >= mySlots.length || cityBuyerSlotIndex < 0) cityBuyerSlotIndex = activeSlotIndex || 0;
  if (wrap && select) {
    wrap.hidden = false; select.innerHTML = "";
    mySlots.forEach((slot, idx) => {
      const opt = document.createElement("option"); opt.value = String(idx);
      const name = (slot?.name && slot.name.trim()) ? slot.name.trim() : `Ficha ${idx + 1}`;
      opt.textContent = `${name} (${Number(slot?.wealth) || 0} ouro)`;
      if (idx === cityBuyerSlotIndex) opt.selected = true;
      select.append(opt);
    });
  }
  if (goldBadge) {
    goldBadge.hidden = false;
    const buyer = mySlots[cityBuyerSlotIndex] || character;
    goldBadge.textContent = `Ouro: ${Number(buyer?.wealth) || 0}`;
  }
}

const cityBuyerSelectEl = $("#cityBuyerSelect");
if (cityBuyerSelectEl) cityBuyerSelectEl.addEventListener("change", () => { cityBuyerSlotIndex = Number(cityBuyerSelectEl.value) || 0; updateCityCartBar(); });

function updateCityCartBar() {
  updateCityBuyerSelector();
  const bar = $("#cityCartBar"); if (!bar) return;
  if (isGM) { bar.hidden = true; return; }
  const { total, count } = getCityCartDetails();
  bar.hidden = count === 0;
  const countEl = $("#cityCartCount"), totalEl = $("#cityCartTotal");
  if (countEl) countEl.textContent = `${count} selecionado(s)`;
  if (totalEl) totalEl.textContent = `Total: ${total} ouro`;
}

function rollRandomShopItems(shop, qty) {
  const parsed = cityState.catalog.map(parseCityCatalogLine).filter(Boolean);
  if (!parsed.length) return;
  const cat = String(shop.category || "").trim().toLowerCase();
  let pool = cat ? parsed.filter(i => i.category.toLowerCase() === cat) : parsed;
  if (!pool.length) pool = parsed;
  const shuffled = [...pool].sort(() => (die(1000) - 500));
  shop.items = shuffled.slice(0, Math.max(1, Math.min(qty, shuffled.length))).map(p => ({ id: genId(), name: p.name, price: p.price, load: p.load, type: p.type }));
}

function renderCity() {
  const gmControls = $("#cityGmControls"), catalogPanel = $("#cityCatalogPanel"), toggleVisible = $("#cityVisibleToggle"), catalogInput = $("#cityCatalogInput"), list = $("#cityShopsList");
  if (!list) return;
  if (gmControls) gmControls.hidden = !isGM;
  if (!isGM && catalogPanel) catalogPanel.hidden = true;
  if (toggleVisible) toggleVisible.checked = Boolean(cityState.enabled);
  if (catalogInput && document.activeElement !== catalogInput) catalogInput.value = cityState.catalog.join("\n");

  const shopsToShow = isGM ? cityState.shops : cityState.shops.filter(s => s.visible);
  list.innerHTML = "";
  if (!shopsToShow.length) {
    list.innerHTML = `<div class="city-empty">${isGM ? 'Nenhum comércio cadastrado. Clique em "+ Comércio".' : 'Nenhum comércio aberto no momento.'}</div>`;
    updateCityCartBar(); return;
  }

  shopsToShow.forEach(shop => {
    const card = document.createElement("div"); card.className = "city-shop-card" + (!shop.visible ? " hidden-shop" : "");
    const header = document.createElement("div"); header.className = "city-shop-header";
    const heading = document.createElement("div"); heading.className = "city-shop-heading";
    const nameEl = document.createElement("div"); nameEl.className = "city-shop-name"; nameEl.textContent = shop.name + (!shop.visible && isGM ? " (Oculto)" : "");
    const descEl = document.createElement("div"); descEl.className = "city-shop-desc"; descEl.textContent = shop.desc || (shop.category ? `Categoria: ${shop.category}` : "");
    heading.append(nameEl, descEl); header.append(heading);

    if (isGM) {
      const actions = document.createElement("div"); actions.className = "city-shop-gm-actions";
      const visLabel = document.createElement("label"); visLabel.className = "creatures-visibility-toggle";
      const visChk = document.createElement("input"); visChk.type = "checkbox"; visChk.checked = Boolean(shop.visible);
      visChk.addEventListener("change", () => { shop.visible = visChk.checked; renderCity(); syncCityChange(); });
      const visSpan = document.createElement("span"); visSpan.textContent = "Visível"; visLabel.append(visChk, visSpan);
      const qtyInput = document.createElement("input"); qtyInput.type = "number"; qtyInput.min = "1"; qtyInput.max = "20"; qtyInput.value = "3"; qtyInput.className = "city-qty-input";
      const rollBtn = document.createElement("button"); rollBtn.type = "button"; rollBtn.className = "small-button"; rollBtn.textContent = "Sortear";
      rollBtn.addEventListener("click", () => { rollRandomShopItems(shop, Math.max(1, Number(qtyInput.value) || 3)); renderCity(); syncCityChange(); });
      const editBtn = document.createElement("button"); editBtn.type = "button"; editBtn.className = "small-button"; editBtn.textContent = "Editar";
      editBtn.addEventListener("click", () => {
        const newName = prompt("Nome do comércio:", shop.name); if (!newName || !newName.trim()) return;
        const newDesc = prompt("Descrição curta:", shop.desc || "") ?? shop.desc;
        const newCat = prompt("Categoria no catálogo:", shop.category || "") ?? shop.category;
        shop.name = newName.trim(); shop.desc = newDesc.trim(); shop.category = newCat.trim();
        renderCity(); syncCityChange();
      });
      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "creature-remove-btn"; delBtn.textContent = "×";
      delBtn.addEventListener("click", () => { if (!confirm(`Remover "${shop.name}"?`)) return; cityState.shops = cityState.shops.filter(s => s.id !== shop.id); renderCity(); syncCityChange(); });
      actions.append(visLabel, qtyInput, rollBtn, editBtn, delBtn); header.append(actions);
    }

    const itemsList = document.createElement("div"); itemsList.className = "city-items-list";
    if (!shop.items.length) {
      const empty = document.createElement("div"); empty.className = "city-item-meta"; empty.textContent = "Nenhum item ou serviço disponível."; itemsList.append(empty);
    } else {
      shop.items.forEach(item => {
        const row = document.createElement("div"); row.className = "city-item-row";
        const info = document.createElement("div"); info.className = "city-item-info";
        const iName = document.createElement("span"); iName.className = "city-item-name"; iName.textContent = item.name;
        const iMeta = document.createElement("span"); iMeta.className = "city-item-meta";
        iMeta.textContent = `${item.price} ouro • ${item.type === "servico" ? "Serviço" : "Item"}${item.type === "item" && item.load ? ` • Carga ${item.load}` : ""}`;
        info.append(iName, iMeta);
        const controls = document.createElement("div"); controls.className = "city-item-controls";
        if (!isGM) {
          const minus = document.createElement("button"); minus.type = "button"; minus.className = "city-cart-btn"; minus.textContent = "−";
          minus.addEventListener("click", () => { const cur = Number(cityCart[item.id]) || 0; if (cur <= 1) delete cityCart[item.id]; else cityCart[item.id] = cur - 1; qtySpan.textContent = String(Number(cityCart[item.id]) || 0); updateCityCartBar(); });
          const qtySpan = document.createElement("span"); qtySpan.className = "city-cart-qty"; qtySpan.textContent = String(Number(cityCart[item.id]) || 0);
          const plus = document.createElement("button"); plus.type = "button"; plus.className = "city-cart-btn"; plus.textContent = "+";
          plus.addEventListener("click", () => { cityCart[item.id] = (Number(cityCart[item.id]) || 0) + 1; qtySpan.textContent = String(cityCart[item.id]); updateCityCartBar(); });
          controls.append(minus, qtySpan, plus);
        }
        if (isGM) {
          const rmItem = document.createElement("button"); rmItem.type = "button"; rmItem.className = "remove"; rmItem.textContent = "×";
          rmItem.addEventListener("click", () => { shop.items = shop.items.filter(x => x.id !== item.id); renderCity(); syncCityChange(); });
          controls.append(rmItem);
        }
        row.append(info, controls); itemsList.append(row);
      });
    }
    card.append(header, itemsList);
    if (isGM) {
      const addRow = document.createElement("div"); addRow.className = "city-add-item-row";
      const inName = document.createElement("input"); inName.placeholder = "Nome do item ou serviço";
      const inPrice = document.createElement("input"); inPrice.type = "number"; inPrice.min = "0"; inPrice.placeholder = "Ouro"; inPrice.style.width = "64px";
      const inLoad = document.createElement("input"); inLoad.placeholder = "Carga"; inLoad.style.width = "56px";
      const inType = document.createElement("select"); inType.innerHTML = `<option value="item">Item</option><option value="servico">Serviço</option>`;
      const addBtn = document.createElement("button"); addBtn.type = "button"; addBtn.className = "small-button"; addBtn.textContent = "+ Adicionar";
      addBtn.addEventListener("click", () => {
        const name = inName.value.trim(); if (!name) return;
        shop.items.push({ id: genId(), name, price: Math.max(0, Number(inPrice.value) || 0), load: inLoad.value.trim(), type: inType.value === "servico" ? "servico" : "item" });
        renderCity(); syncCityChange();
      });
      addRow.append(inName, inPrice, inLoad, inType, addBtn); card.append(addRow);
    }
    list.append(card);
  });
  updateCityCartBar();
}

const cityVisibleToggle = $("#cityVisibleToggle");
if (cityVisibleToggle) cityVisibleToggle.addEventListener("change", () => { if (!isGM) return; cityState.enabled = cityVisibleToggle.checked; updateGMPanel(lastParty); syncCityChange(); });
const toggleCityCatalogBtn = $("#toggleCityCatalogBtn"), cityCatalogPanel = $("#cityCatalogPanel");
if (toggleCityCatalogBtn && cityCatalogPanel) toggleCityCatalogBtn.addEventListener("click", () => { if (!isGM) return; cityCatalogPanel.hidden = !cityCatalogPanel.hidden; });
const saveCityCatalogBtn = $("#saveCityCatalogBtn");
if (saveCityCatalogBtn) saveCityCatalogBtn.addEventListener("click", () => {
  if (!isGM) return;
  const lines = ($("#cityCatalogInput")?.value || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  cityState.catalog = lines.length ? lines : [...DEFAULT_CITY_CATALOG];
  syncCityChange(); if (cityCatalogPanel) cityCatalogPanel.hidden = true;
});
const resetCityCatalogBtn = $("#resetCityCatalogBtn");
if (resetCityCatalogBtn) resetCityCatalogBtn.addEventListener("click", () => {
  if (!isGM || !confirm("Restaurar o catálogo geral da Cidade para o padrão?")) return;
  cityState.catalog = [...DEFAULT_CITY_CATALOG];
  const inp = $("#cityCatalogInput"); if (inp) inp.value = cityState.catalog.join("\n");
  syncCityChange();
});
const resetCityShopsBtn = $("#resetCityShopsBtn");
if (resetCityShopsBtn) resetCityShopsBtn.addEventListener("click", () => {
  if (!isGM || !confirm("Restaurar a lista de comércios para os 6 comerciantes padrão?")) return;
  cityState.shops = createDefaultShops();
  cityCart = {};
  renderCity();
  syncCityChange();
});
const addShopBtn = $("#addShopBtn");
if (addShopBtn) addShopBtn.addEventListener("click", () => {
  if (!isGM) return;
  const name = prompt("Nome do novo comércio:", "Novo Comércio"); if (!name || !name.trim()) return;
  cityState.shops.push({ id: genId(), name: name.trim(), desc: prompt("Descrição curta:", "") || "", category: prompt("Categoria:", name.trim()) || "", visible: false, items: [] });
  renderCity(); syncCityChange();
});
const cityCartClearBtn = $("#cityCartClearBtn");
if (cityCartClearBtn) cityCartClearBtn.addEventListener("click", () => { cityCart = {}; renderCity(); });
const cityCartBuyBtn = $("#cityCartBuyBtn");
if (cityCartBuyBtn) cityCartBuyBtn.addEventListener("click", async () => {
  if (isGM) return;
  const chosenIdx = Math.max(0, Math.min(mySlots.length - 1, cityBuyerSlotIndex));
  const targetChar = mySlots[chosenIdx]; if (!targetChar) return;
  const { entries, total, count } = getCityCartDetails(); if (count === 0) return;
  const currentGold = Number(targetChar.wealth) || 0;
  const charName = (targetChar.name && targetChar.name.trim()) ? targetChar.name.trim() : `Ficha ${chosenIdx + 1}`;
  if (currentGold < total) { alert(`Ouro insuficiente para ${charName}!`); return; }
  if (!confirm(`Confirmar compra de ${count} item(ns) por ${total} ouro com ${charName}?`)) return;
  targetChar.wealth = currentGold - total;
  const boughtSummary = [];
  entries.forEach(({ item, qty }) => {
    if (item.type === "item") for (let i = 0; i < qty; i++) targetChar.inventory.push({ name: item.name, load: item.load ?? "" });
    boughtSummary.push(`${qty}x ${item.name}`);
  });
  if (!Array.isArray(targetChar.purchaseHistory)) targetChar.purchaseHistory = [];
  targetChar.purchaseHistory.unshift({ time: Date.now(), items: boughtSummary, total });
  cityCart = {}; mySlots[chosenIdx] = targetChar;
  if (chosenIdx === activeSlotIndex) character = targetChar;
  await saveCharacter();
  await recordRoll({ kind: `Compra na Cidade (${charName})`, formula: `${boughtSummary.join(", ")} (-${total} ouro)`, total: `-${total}`, isDamage: false });
  renderCity(); if (chosenIdx === activeSlotIndex) updateLoadSummary();
});

// ===== Notas (Arauto & Abrigo) =====
function disconnectNoteObservers() { activeNoteObservers.forEach(ro => ro.disconnect()); activeNoteObservers = []; }
function escapeHtmlBasic(str) { return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function formatNoteInitialContent(note) {
  if (typeof note.html === "string" && note.html.trim()) return note.html;
  return escapeHtmlBasic(typeof note.text === "string" ? note.text : "").replace(/\r?\n/g, "<br>");
}
function createGmNote() { return { id: genId(), text: "", html: "", height: "180px" }; }
function normalizeNoteItem(n) { return { id: n?.id || genId(), text: typeof n?.text === "string" ? n.text : "", html: typeof n?.html === "string" ? n.html : "", height: typeof n?.height === "string" && n.height ? n.height : "180px" }; }

function buildNoteCard({ note, listRef, onRemove, onReorder, onSave, placeholder, boardSelector }) {
  const card = document.createElement("div");
  card.className = "gm-note-card";
  card.dataset.noteId = note.id;
  if (note.height) card.style.height = note.height;

  const header = document.createElement("div"); header.className = "gm-note-header";
  const dragHandle = document.createElement("span"); dragHandle.className = "gm-note-drag"; dragHandle.textContent = "⋮⋮";
  const tools = document.createElement("div"); tools.className = "gm-note-tools";
  const editor = document.createElement("div"); editor.className = "gm-note-editor"; editor.contentEditable = "true"; editor.dataset.placeholder = placeholder; editor.innerHTML = formatNoteInitialContent(note);

  const execFormat = (cmd, value = null) => {
    editor.focus(); document.execCommand(cmd, false, value);
    note.html = editor.innerHTML; note.text = editor.innerText; onSave();
  };
  const makeFmtBtn = (label, title, onClick) => {
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "gm-note-tool-btn"; btn.textContent = label; btn.title = title;
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); onClick(); });
    return btn;
  };
  tools.append(
    makeFmtBtn("T", "Título (alternar H3 / normal)", () => { const c = document.queryCommandValue("formatBlock"); execFormat("formatBlock", String(c).toLowerCase().includes("h3") ? "P" : "H3"); }),
    makeFmtBtn("B", "Negrito", () => execFormat("bold")),
    makeFmtBtn("I", "Itálico", () => execFormat("italic")),
    makeFmtBtn("• Lista", "Lista", () => execFormat("insertUnorderedList"))
  );

  const removeBtn = document.createElement("button"); removeBtn.type = "button"; removeBtn.className = "gm-note-remove"; removeBtn.textContent = "×";
  removeBtn.addEventListener("click", onRemove);
  header.append(dragHandle, tools, removeBtn);

  dragHandle.addEventListener("mousedown", () => { card.draggable = true; });
  dragHandle.addEventListener("mouseup", () => { card.draggable = false; });
  card.addEventListener("dragstart", (e) => { onReorder.setDragged(note.id); card.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; });
  card.addEventListener("dragend", () => { onReorder.setDragged(null); card.draggable = false; card.classList.remove("dragging"); $$(boardSelector + " .gm-note-card").forEach(el => el.classList.remove("drag-over")); });
  card.addEventListener("dragover", (e) => { const d = onReorder.getDragged(); if (!d || d === note.id) return; e.preventDefault(); card.classList.add("drag-over"); });
  card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
  card.addEventListener("drop", (e) => {
    const d = onReorder.getDragged(); if (!d || d === note.id) return; e.preventDefault(); card.classList.remove("drag-over");
    const from = listRef.findIndex(n => n.id === d), to = listRef.findIndex(n => n.id === note.id);
    if (from === -1 || to === -1) return;
    const [moved] = listRef.splice(from, 1); listRef.splice(to, 0, moved);
    onReorder.rerender(); onSave();
  });

  editor.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
  editor.addEventListener("input", () => { note.html = editor.innerHTML; note.text = editor.innerText; onSave(); });

  if (typeof ResizeObserver !== "undefined") {
    let init = false;
    const ro = new ResizeObserver(() => { if (!init) { init = true; return; } if (card.style.height && card.style.height !== note.height) { note.height = card.style.height; onSave(); } });
    ro.observe(card); activeNoteObservers.push(ro);
  }
  card.append(header, editor);
  return card;
}

function createGmFolder(name) { return { id: genId(), name: name || "Nova pasta", notes: [createGmNote()] }; }
function normalizeGmFolders(raw) {
  if (raw && typeof raw === "object" && Array.isArray(raw.folders) && raw.folders.length) {
    return raw.folders.map(f => ({ id: f?.id || genId(), name: typeof f?.name === "string" && f.name.trim() ? f.name.trim() : "Pasta", notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()] }));
  }
  return [{ id: "default", name: "Geral", notes: [createGmNote()] }];
}
function getActiveGmFolder() {
  if (!gmFolders.length) gmFolders = [{ id: "default", name: "Geral", notes: [createGmNote()] }];
  let folder = gmFolders.find(f => f.id === activeGmFolderId);
  if (!folder) { folder = gmFolders[0]; activeGmFolderId = folder.id; }
  return folder;
}
function renderGmFoldersBar() {
  const root = $("#gmFoldersList"); if (!root) return; root.innerHTML = "";
  const active = getActiveGmFolder();
  gmFolders.forEach(folder => {
    const tab = document.createElement("div"); tab.className = "gm-folder-tab" + (folder.id === active.id ? " active" : "");
    tab.addEventListener("click", () => { activeGmFolderId = folder.id; renderGmNotes(); scheduleSaveGmSession(); });
    const nameSpan = document.createElement("span"); nameSpan.textContent = folder.name; tab.append(nameSpan);
    const actions = document.createElement("span"); actions.className = "gm-folder-actions";
    const renameBtn = document.createElement("button"); renameBtn.type = "button"; renameBtn.className = "gm-folder-icon-btn"; renameBtn.textContent = "✎";
    renameBtn.addEventListener("click", e => { e.stopPropagation(); const n = prompt("Nome da pasta:", folder.name); if (n && n.trim()) { folder.name = n.trim(); renderGmFoldersBar(); scheduleSaveGmSession(); } });
    actions.append(renameBtn);
    if (gmFolders.length > 1) {
      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "gm-folder-icon-btn del"; delBtn.textContent = "×";
      delBtn.addEventListener("click", e => {
        e.stopPropagation(); if (!confirm(`Excluir a pasta "${folder.name}"?`)) return;
        gmFolders = gmFolders.filter(f => f.id !== folder.id); activeGmFolderId = gmFolders[0].id;
        renderGmNotes(); scheduleSaveGmSession();
      });
      actions.append(delBtn);
    }
    tab.append(actions); root.append(tab);
  });
}
function renderGmNotes() {
  const board = $("#gmNotesBoard"); if (!board) return; disconnectNoteObservers();
  const folder = getActiveGmFolder(); renderGmFoldersBar(); board.innerHTML = "";
  folder.notes.forEach(note => {
    board.append(buildNoteCard({
      note, listRef: folder.notes, placeholder: "notas do arauto...", boardSelector: "#gmNotesBoard", onSave: scheduleSaveGmSession,
      onRemove: () => {
        if (folder.notes.length > 1 && !confirm("Remover esta nota?")) return;
        folder.notes = folder.notes.filter(n => n.id !== note.id); if (!folder.notes.length) folder.notes.push(createGmNote());
        renderGmNotes(); scheduleSaveGmSession();
      },
      onReorder: { getDragged: () => draggedNoteId, setDragged: (id) => { draggedNoteId = id; }, rerender: renderGmNotes }
    }));
  });
}
const addGmFolderBtn = $("#addGmFolder");
if (addGmFolderBtn) addGmFolderBtn.addEventListener("click", () => { const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return; const f = createGmFolder(n.trim()); gmFolders.push(f); activeGmFolderId = f.id; renderGmNotes(); scheduleSaveGmSession(); });
const addGmNoteBtn = $("#addGmNote");
if (addGmNoteBtn) addGmNoteBtn.addEventListener("click", () => { const f = getActiveGmFolder(); f.notes.push(createGmNote()); renderGmNotes(); scheduleSaveGmSession(); });

// ===== Abrigo (Sincronizado via Broadcast + Salvo no Mestre) =====
function normalizeShelter(raw) {
  const chest = Array.isArray(raw?.chest) ? raw.chest.map(i => ({ name: i?.name ?? "", load: i?.load ?? "" })) : [];
  const chestGold = Number(raw?.chestGold) || 0;
  const folders = Array.isArray(raw?.folders) ? raw.folders.map(f => ({ id: f?.id || genId(), name: typeof f?.name === "string" && f.name.trim() ? f.name.trim() : "Nota", notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()] })) : [];
  const activeFolderId = raw?.activeFolderId === "chest" || folders.some(f => f.id === raw?.activeFolderId) ? raw.activeFolderId : "chest";
  return { chest, chestGold, folders, activeFolderId };
}
function syncShelterChange() {
  broadcast("SHELTER_UPDATE", { shelter: shelterState });
  if (isGM) scheduleSaveGmSession();
}
function updateChestTargetSelector() {
  const wrap = $("#chestTargetWrap"), select = $("#chestTargetSelect");
  if (isGM || !mySlots.length) { if (wrap) wrap.hidden = true; return; }
  if (chestTargetSlotIndex >= mySlots.length || chestTargetSlotIndex < 0) chestTargetSlotIndex = activeSlotIndex || 0;
  if (wrap && select) {
    wrap.hidden = false;
    select.innerHTML = "";
    mySlots.forEach((slot, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      const name = (slot?.name && slot.name.trim()) ? slot.name.trim() : `Ficha ${idx + 1}`;
      opt.textContent = name;
      if (idx === chestTargetSlotIndex) opt.selected = true;
      select.append(opt);
    });
  }
}
const chestTargetSelectEl = $("#chestTargetSelect");
if (chestTargetSelectEl) chestTargetSelectEl.addEventListener("change", () => { chestTargetSlotIndex = Number(chestTargetSelectEl.value) || 0; });

function renderShelterChest() {
  updateChestTargetSelector();
  const goldInput = $("#chestGoldInput"); if (goldInput) goldInput.value = shelterState.chestGold ?? 0;
  const root = $("#chestInventory"); if (!root) return; root.innerHTML = "";
  shelterState.chest.forEach((item, i) => {
    const row = document.createElement("div"); row.className = "chest-item-row";
    const num = document.createElement("span"); num.className = "item-number"; num.textContent = String(i + 1).padStart(2, "0");
    const name = document.createElement("input"); name.value = item.name ?? ""; name.placeholder = "Item no baú";
    name.addEventListener("input", () => { shelterState.chest[i].name = name.value; syncShelterChange(); });
    const load = document.createElement("input"); load.value = item.load ?? ""; load.placeholder = "Carga"; load.className = "chest-item-load";
    load.addEventListener("input", () => { shelterState.chest[i].load = load.value; syncShelterChange(); });
    row.append(num, name, load);
    if (!isGM) {
      const toBagBtn = document.createElement("button"); toBagBtn.type = "button"; toBagBtn.className = "move-item-btn"; toBagBtn.textContent = "← Mochila";
      toBagBtn.addEventListener("click", async () => {
        const chosenIdx = Math.max(0, Math.min(mySlots.length - 1, chestTargetSlotIndex));
        const targetChar = mySlots[chosenIdx]; if (!targetChar) return;
        const [moved] = shelterState.chest.splice(i, 1);
        targetChar.inventory.push({ name: moved?.name ?? "", load: moved?.load ?? "" });
        mySlots[chosenIdx] = targetChar;
        if (chosenIdx === activeSlotIndex) character = targetChar;
        renderShelterChest(); syncShelterChange(); await saveCharacter();
      });
      row.append(toBagBtn);
    }
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove"; remove.textContent = "×";
    remove.addEventListener("click", () => { shelterState.chest.splice(i, 1); renderShelterChest(); syncShelterChange(); });
    row.append(remove); root.append(row);
  });
}
const chestGoldInput = $("#chestGoldInput");
if (chestGoldInput) chestGoldInput.addEventListener("input", () => { shelterState.chestGold = Math.max(0, Number(chestGoldInput.value) || 0); syncShelterChange(); });
function renderShelterFoldersBar() {
  const root = $("#shelterFoldersList"); if (!root) return; root.innerHTML = "";
  const chestTab = document.createElement("div"); chestTab.className = "gm-folder-tab" + (shelterState.activeFolderId === "chest" ? " active" : ""); chestTab.textContent = "Baú";
  chestTab.addEventListener("click", () => { shelterState.activeFolderId = "chest"; renderShelter(); });
  root.append(chestTab);
  shelterState.folders.forEach(folder => {
    const tab = document.createElement("div"); tab.className = "gm-folder-tab" + (shelterState.activeFolderId === folder.id ? " active" : "");
    tab.addEventListener("click", () => { shelterState.activeFolderId = folder.id; renderShelter(); });
    const nameSpan = document.createElement("span"); nameSpan.textContent = folder.name; tab.append(nameSpan);
    const actions = document.createElement("span"); actions.className = "gm-folder-actions";
    const renameBtn = document.createElement("button"); renameBtn.type = "button"; renameBtn.className = "gm-folder-icon-btn"; renameBtn.textContent = "✎";
    renameBtn.addEventListener("click", e => { e.stopPropagation(); const n = prompt("Nome da pasta:", folder.name); if (n && n.trim()) { folder.name = n.trim(); renderShelterFoldersBar(); syncShelterChange(); } });
    const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "gm-folder-icon-btn del"; delBtn.textContent = "×";
    delBtn.addEventListener("click", e => { e.stopPropagation(); if (!confirm(`Excluir "${folder.name}"?`)) return; shelterState.folders = shelterState.folders.filter(f => f.id !== folder.id); shelterState.activeFolderId = "chest"; renderShelter(); syncShelterChange(); });
    actions.append(renameBtn, delBtn); tab.append(actions); root.append(tab);
  });
}
function renderShelterNotes() {
  const board = $("#shelterNotesBoard"); if (!board) return; disconnectNoteObservers();
  const folder = shelterState.folders.find(f => f.id === shelterState.activeFolderId); if (!folder) return; board.innerHTML = "";
  folder.notes.forEach(note => {
    board.append(buildNoteCard({
      note, listRef: folder.notes, placeholder: "notas do abrigo...", boardSelector: "#shelterNotesBoard", onSave: syncShelterChange,
      onRemove: () => {
        if (folder.notes.length > 1 && !confirm("Remover esta nota?")) return;
        folder.notes = folder.notes.filter(n => n.id !== note.id); if (!folder.notes.length) folder.notes.push(createGmNote());
        renderShelterNotes(); syncShelterChange();
      },
      onReorder: { getDragged: () => draggedShelterNoteId, setDragged: (id) => { draggedShelterNoteId = id; }, rerender: renderShelterNotes }
    }));
  });
}
function renderShelter() {
  renderShelterFoldersBar();
  const isChest = shelterState.activeFolderId === "chest";
  if ($("#shelterChestPanel")) $("#shelterChestPanel").hidden = !isChest;
  if ($("#shelterNotesPanel")) $("#shelterNotesPanel").hidden = isChest;
  if (isChest) renderShelterChest(); else renderShelterNotes();
}
const addChestItemBtn = $("#addChestItem");
if (addChestItemBtn) addChestItemBtn.addEventListener("click", () => { shelterState.chest.push({ name: "", load: "" }); renderShelterChest(); syncShelterChange(); });
const addShelterFolderBtn = $("#addShelterFolder");
if (addShelterFolderBtn) addShelterFolderBtn.addEventListener("click", () => { const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return; const f = createGmFolder(n.trim()); shelterState.folders.push(f); shelterState.activeFolderId = f.id; renderShelter(); syncShelterChange(); });
const addShelterNoteBtn = $("#addShelterNote");
if (addShelterNoteBtn) addShelterNoteBtn.addEventListener("click", () => { const f = shelterState.folders.find(f => f.id === shelterState.activeFolderId); if (!f) return; f.notes.push(createGmNote()); renderShelterNotes(); syncShelterChange(); });

// ===== Listas de Sorteio =====
function normalizeTables(raw) {
  const toList = (arr, fb) => { if (!Array.isArray(arr)) return [...fb]; const c = arr.map(x => String(x || "").trim()).filter(Boolean); return c.length ? c : [...fb]; };
  return { weapons: toList(raw?.weapons, DEFAULT_WEAPONS), armors: toList(raw?.armors, DEFAULT_ARMORS), equipment: toList(raw?.equipment, DEFAULT_EQUIPMENT), traumas: toList(raw?.traumas, DEFAULT_TRAUMAS) };
}
function populateTablesEditor() {
  if ($("#tableWeaponsInput")) $("#tableWeaponsInput").value = customTables.weapons.join("\n");
  if ($("#tableArmorsInput")) $("#tableArmorsInput").value = customTables.armors.join("\n");
  if ($("#tableEquipmentInput")) $("#tableEquipmentInput").value = customTables.equipment.join("\n");
  if ($("#tableTraumasInput")) $("#tableTraumasInput").value = customTables.traumas.join("\n");
}
const toggleTablesEditorBtn = $("#toggleTablesEditorBtn"), gmTablesPanel = $("#gmTablesPanel");
if (toggleTablesEditorBtn && gmTablesPanel) toggleTablesEditorBtn.addEventListener("click", () => { gmTablesPanel.hidden = !gmTablesPanel.hidden; if (!gmTablesPanel.hidden) populateTablesEditor(); });
const saveTablesBtn = $("#saveTablesBtn");
if (saveTablesBtn) saveTablesBtn.addEventListener("click", () => {
  const split = (id, fb) => { const l = ($(id)?.value || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean); return l.length ? l : [...fb]; };
  customTables = { weapons: split("#tableWeaponsInput", DEFAULT_WEAPONS), armors: split("#tableArmorsInput", DEFAULT_ARMORS), equipment: split("#tableEquipmentInput", DEFAULT_EQUIPMENT), traumas: split("#tableTraumasInput", DEFAULT_TRAUMAS) };
  scheduleSaveGmSession(); broadcastSharedStateToAll(); if (gmTablesPanel) gmTablesPanel.hidden = true;
});
const resetTablesBtn = $("#resetTablesBtn");
if (resetTablesBtn) resetTablesBtn.addEventListener("click", () => {
  if (!confirm("Restaurar listas para o padrão?")) return;
  customTables = normalizeTables(null); populateTablesEditor(); scheduleSaveGmSession(); broadcastSharedStateToAll();
});

// ===== Consulta Rápida =====
function escapeHtml(str) { return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function formatInlineMd(str) { return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>"); }
function renderMarkdownLite(md) {
  const lines = String(md || "").split(/\r?\n/); let html = "", inTable = false;
  const closeTable = () => { if (inTable) { html += "</tbody></table>"; inTable = false; } };
  for (const l of lines) {
    const raw = l.trim(); if (!raw) { closeTable(); continue; }
    if (raw.startsWith("|") && raw.endsWith("|")) {
      const cells = raw.slice(1, -1).split("|").map(c => c.trim());
      if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;
      if (!inTable) { inTable = true; html += "<table><thead><tr>" + cells.map(c => `<th>${formatInlineMd(c)}</th>`).join("") + "</tr></thead><tbody>"; }
      else html += "<tr>" + cells.map(c => `<td>${formatInlineMd(c)}</td>`).join("") + "</tr>";
      continue;
    }
    closeTable();
    if (raw.startsWith("# ") || raw.startsWith("## ")) html += `<h2>${formatInlineMd(raw.replace(/^#+\s*/, ""))}</h2>`;
    else html += `<p>${formatInlineMd(raw)}</p>`;
  }
  closeTable(); return html;
}
function applyConsultaFilter() {
  const renderEl = $("#consultaRender"); if (!renderEl) return;
  const q = consultaSearchTerm.trim().toLowerCase();
  renderEl.querySelectorAll("mark.consulta-hit").forEach(m => m.replaceWith(document.createTextNode(m.textContent)));
  renderEl.normalize();
  if (!q) { renderEl.querySelectorAll("p, tr, h2, table").forEach(el => { el.hidden = false; }); return; }
  renderEl.querySelectorAll("p").forEach(p => { p.hidden = !p.textContent.toLowerCase().includes(q); });
  renderEl.querySelectorAll("table").forEach(table => {
    let any = false; table.querySelectorAll("tbody tr").forEach(tr => { const m = tr.textContent.toLowerCase().includes(q); tr.hidden = !m; if (m) any = true; });
    table.hidden = !any;
  });
  renderEl.querySelectorAll("h2").forEach(h => { h.hidden = !h.textContent.toLowerCase().includes(q); });
}
async function loadConsulta() {
  try {
    const localBackup = localStorage.getItem("demono-consulta");
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      if (typeof meta?.[CONSULTA_NAMESPACE] === "string" && meta[CONSULTA_NAMESPACE].trim()) {
        consultaMarkdown = meta[CONSULTA_NAMESPACE]; localStorage.setItem("demono-consulta", consultaMarkdown);
      } else if (localBackup && localBackup.trim()) {
        consultaMarkdown = localBackup;
        if (isGM && OBR.room?.setMetadata) await OBR.room.setMetadata({ [CONSULTA_NAMESPACE]: consultaMarkdown });
      }
    } else if (localBackup) consultaMarkdown = localBackup;
  } catch (e) { console.error(e); }
}
async function saveConsulta(text) {
  consultaMarkdown = text;
  try {
    localStorage.setItem("demono-consulta", consultaMarkdown);
    if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [CONSULTA_NAMESPACE]: consultaMarkdown });
  } catch (e) { console.error(e); }
}
function renderConsulta() {
  const renderEl = $("#consultaRender"), editorEl = $("#consultaEditor"), gmControls = $("#consultaGmControls");
  const roBadge = $("#consultaReadonlyBadge"), editBtn = $("#consultaToggleEdit"), saveBtn = $("#consultaSaveBtn"), cancelBtn = $("#consultaCancelBtn"), searchBar = $("#consultaSearchBar");
  if (!renderEl || !editorEl) return;
  if (gmControls) gmControls.hidden = !isGM; if (roBadge) roBadge.hidden = isGM;
  if (consultaEditing && isGM) {
    renderEl.hidden = true; editorEl.hidden = false; editorEl.value = consultaMarkdown;
    if (searchBar) searchBar.hidden = true; if (editBtn) editBtn.hidden = true; if (saveBtn) saveBtn.hidden = false; if (cancelBtn) cancelBtn.hidden = false;
  } else {
    consultaEditing = false; renderEl.hidden = false; editorEl.hidden = true;
    if (searchBar) searchBar.hidden = false; renderEl.innerHTML = renderMarkdownLite(consultaMarkdown); applyConsultaFilter();
    if (editBtn) editBtn.hidden = !isGM; if (saveBtn) saveBtn.hidden = true; if (cancelBtn) cancelBtn.hidden = true;
  }
}
if ($("#consultaSearchInput")) $("#consultaSearchInput").addEventListener("input", () => { consultaSearchTerm = $("#consultaSearchInput").value; applyConsultaFilter(); });
if ($("#consultaToggleEdit")) $("#consultaToggleEdit").addEventListener("click", () => { if (!isGM) return; consultaEditing = true; renderConsulta(); });
if ($("#consultaSaveBtn")) $("#consultaSaveBtn").addEventListener("click", async () => { if (!isGM) return; await saveConsulta($("#consultaEditor").value); consultaEditing = false; renderConsulta(); });
if ($("#consultaCancelBtn")) $("#consultaCancelBtn").addEventListener("click", () => { consultaEditing = false; renderConsulta(); });

// ===== Ações / Rolagens (Sincronizadas via Broadcast) =====
const ATTR_NAMES = { physical: "Físico", agility: "Agilidade", will: "Vontade" };
function getCurrentCharacterName() {
  if (isGM) return "Arauto do Caos";
  const active = isViewingSelf() ? character : mySlots[activeSlotIndex];
  return (active?.name && active.name.trim()) ? active.name.trim() : "Desgraçado";
}
function formatTime(ts) { try { return new Date(ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; } }
function showDiceOverlay({ label, sides, finalDie, detail, isDamage }) {
  const overlay = $("#diceOverlay"), labelEl = $("#diceOverlayLabel"), shapeEl = $("#diceOverlayShape"), valueEl = $("#diceOverlayValue"), detailEl = $("#diceOverlayDetail");
  if (!overlay || !shapeEl || !valueEl) return;
  clearInterval(diceAnimTimer); clearTimeout(diceHideTimer);
  if (labelEl) labelEl.textContent = label;
  if (detailEl) detailEl.textContent = "Rolando...";
  shapeEl.classList.remove("rolling", "landed", "damage");
  if (isDamage) shapeEl.classList.add("damage");
  void shapeEl.offsetWidth; shapeEl.classList.add("rolling"); overlay.hidden = false;
  let ticks = 0;
  diceAnimTimer = setInterval(() => {
    ticks++; valueEl.textContent = String(die(sides));
    if (ticks >= 10) {
      clearInterval(diceAnimTimer); valueEl.textContent = String(finalDie);
      shapeEl.classList.remove("rolling"); void shapeEl.offsetWidth; shapeEl.classList.add("landed");
      if (detailEl) detailEl.textContent = detail;
    }
  }, 55);
  diceHideTimer = setTimeout(() => { overlay.hidden = true; }, 3200);
}
async function recordRoll({ kind, formula, total, isDamage }) {
  const entry = { id: genId(), character: getCurrentCharacterName(), kind, formula, total, isDamage: Boolean(isDamage), time: Date.now() };
  rollHistory = [entry, ...rollHistory].slice(0, MAX_ROLL_HISTORY);
  if (viewingPlayerId === "rolls") renderRolls();
  broadcast("NEW_ROLL", { entry });
  if (isGM) scheduleSaveGmSession();
}
function rollAttribute(attrKey) {
  if (isReadOnly() || !character) return;
  const mod = Number(character[attrKey]) || 0;
  const { excess, armorPenalty } = getLoadMetrics(character);
  const totalPenalty = attrKey === "agility" ? excess + armorPenalty : excess;
  const fmtExcess = Number.isInteger(excess) ? excess : Number(excess.toFixed(1));
  const rolled = die(20);
  const total = rolled + mod - totalPenalty;
  const fmtTotal = Number.isInteger(total) ? total : Number(total.toFixed(1));
  const sign = mod >= 0 ? "+" : "-";
  let penPart = "";
  if (excess > 0) penPart += ` - ${fmtExcess} (carga)`;
  if (attrKey === "agility" && armorPenalty > 0) penPart += ` - 1 (arm. carga 3+)`;
  const formula = `D20 (${rolled}) ${sign} ${Math.abs(mod)}${penPart} = ${fmtTotal}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — ${ATTR_NAMES[attrKey] || attrKey}`, sides: 20, finalDie: rolled, detail: formula, isDamage: false });
  recordRoll({ kind: ATTR_NAMES[attrKey] || attrKey, formula, total: fmtTotal, isDamage: false });
}
function rollDamage(sides, hand) {
  if (isReadOnly() || !character) return;
  const rolled = die(sides), formula = `D${sides} = ${rolled}`, kind = `Dano — ${hand}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — ${kind}`, sides, finalDie: rolled, detail: formula, isDamage: true });
  recordRoll({ kind, formula, total: rolled, isDamage: true });
}
function renderRolls() {
  const list = $("#rollsList"), clearBtn = $("#clearRollsBtn"); if (!list) return;
  if (clearBtn) clearBtn.hidden = !isGM || rollHistory.length === 0;
  if (!rollHistory.length) { list.innerHTML = `<div class="rolls-empty">Nenhuma ação registrada ainda.</div>`; return; }
  list.innerHTML = "";
  rollHistory.forEach(item => {
    const row = document.createElement("div"); row.className = "roll-entry" + (item.isDamage ? " damage" : "");
    const meta = document.createElement("div"); meta.className = "roll-meta";
    const c = document.createElement("span"); c.className = "roll-character"; c.textContent = item.character || "Desgraçado";
    const k = document.createElement("span"); k.className = "roll-kind"; k.textContent = item.kind || "Ação";
    const t = document.createElement("span"); t.className = "roll-time"; t.textContent = formatTime(item.time);
    meta.append(c, k, t);
    const f = document.createElement("div"); f.className = "roll-formula"; f.textContent = item.formula || "";
    const tot = document.createElement("div"); tot.className = "roll-total"; tot.textContent = String(item.total ?? "");
    row.append(meta, f, tot); list.append(row);
  });
}
$$("[data-roll-attr]").forEach(btn => btn.addEventListener("click", () => rollAttribute(btn.dataset.rollAttr)));
$$("[data-roll-direct]").forEach(btn => btn.addEventListener("click", () => {
  const sides = Number(btn.dataset.rollDirect), rolled = die(sides), formula = `D${sides} = ${rolled}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — D${sides}`, sides, finalDie: rolled, detail: formula, isDamage: false });
  recordRoll({ kind: `Rolagem direta (D${sides})`, formula, total: rolled, isDamage: false });
}));
if ($("#diceOverlay")) $("#diceOverlay").addEventListener("click", () => { clearInterval(diceAnimTimer); clearTimeout(diceHideTimer); $("#diceOverlay").hidden = true; });
if ($("#clearRollsBtn")) $("#clearRollsBtn").addEventListener("click", () => {
  if (!isGM || !confirm("Limpar todo o histórico público de ações?")) return;
  rollHistory = []; renderRolls(); broadcast("CLEAR_ROLLS", {}); scheduleSaveGmSession();
});

// ===== Criaturas =====
function createCreatureAttack() { return { id: genId(), name: "" }; }
function createCreature() { return { id: genId(), name: "", nd: "", blood: "", bloodMax: "", attacks: [createCreatureAttack()], description: "", collapsed: false }; }
function normalizeCreatures(raw) {
  if (!raw || typeof raw !== "object") return { hideRolls: false, items: [] };
  const items = Array.isArray(raw.items) ? raw.items.map(c => ({
    id: c?.id || genId(), name: typeof c?.name === "string" ? c.name : "", nd: c?.nd ?? "", blood: c?.blood ?? "", bloodMax: c?.bloodMax ?? "",
    attacks: Array.isArray(c?.attacks) && c.attacks.length ? c.attacks.map(a => ({ id: a?.id || genId(), name: typeof a?.name === "string" ? a.name : "" })) : [createCreatureAttack()],
    description: typeof c?.description === "string" ? c.description : "", collapsed: Boolean(c?.collapsed)
  })) : [];
  return { hideRolls: Boolean(raw.hideRolls), items };
}
function rollCreatureAttack(creature, attack, sides) {
  const rolled = die(sides), cn = (creature.name || "Criatura").trim(), an = (attack.name || "Ataque").trim(), formula = `D${sides} = ${rolled}`;
  showDiceOverlay({ label: `${cn} — ${an}${creaturesState.hideRolls ? " (Oculta)" : ""}`, sides, finalDie: rolled, detail: formula, isDamage: true });
  if (!creaturesState.hideRolls) recordRoll({ kind: `Criatura — ${an}`, formula, total: rolled, isDamage: true });
}
function renderCreatures() {
  const list = $("#creaturesList"), toggle = $("#hideCreatureRollsToggle");
  if (toggle) toggle.checked = Boolean(creaturesState.hideRolls);
  if (!list) return; list.innerHTML = "";
  if (!creaturesState.items.length) { list.innerHTML = `<div class="creatures-empty">Nenhuma criatura cadastrada. Clique em "+ Nova criatura".</div>`; return; }
  creaturesState.items.forEach((creature, cIdx) => {
    const card = document.createElement("div"); card.className = "creature-card" + (creature.collapsed ? " collapsed" : "");
    const header = document.createElement("div"); header.className = "creature-header";
    const orderBtns = document.createElement("div"); orderBtns.className = "creature-order-btns";
    const up = document.createElement("button"); up.type = "button"; up.className = "creature-icon-btn"; up.textContent = "▲"; up.disabled = cIdx === 0;
    up.addEventListener("click", () => { if (cIdx === 0) return; const a = creaturesState.items; [a[cIdx - 1], a[cIdx]] = [a[cIdx], a[cIdx - 1]]; renderCreatures(); scheduleSaveGmSession(); });
    const dn = document.createElement("button"); dn.type = "button"; dn.className = "creature-icon-btn"; dn.textContent = "▼"; dn.disabled = cIdx === creaturesState.items.length - 1;
    dn.addEventListener("click", () => { const a = creaturesState.items; if (cIdx >= a.length - 1) return; [a[cIdx + 1], a[cIdx]] = [a[cIdx], a[cIdx + 1]]; renderCreatures(); scheduleSaveGmSession(); });
    orderBtns.append(up, dn);
    const nameIn = document.createElement("input"); nameIn.type = "text"; nameIn.placeholder = "Nome da criatura"; nameIn.value = creature.name;
    nameIn.addEventListener("input", () => { creature.name = nameIn.value; scheduleSaveGmSession(); });
    const ha = document.createElement("div"); ha.className = "creature-header-actions";
    const cb = document.createElement("button"); cb.type = "button"; cb.className = "creature-collapse-btn"; cb.textContent = creature.collapsed ? "+" : "−";
    cb.addEventListener("click", () => { creature.collapsed = !creature.collapsed; renderCreatures(); scheduleSaveGmSession(); });
    const rb = document.createElement("button"); rb.type = "button"; rb.className = "creature-remove-btn"; rb.textContent = "×";
    rb.addEventListener("click", () => { if (!confirm("Remover criatura?")) return; creaturesState.items = creaturesState.items.filter(c => c.id !== creature.id); renderCreatures(); scheduleSaveGmSession(); });
    ha.append(cb, rb); header.append(orderBtns, nameIn, ha);
    const body = document.createElement("div"); body.className = "creature-body";
    const sr = document.createElement("div"); sr.className = "creature-stats-row";
    sr.innerHTML = `<div class="creature-inline-stat"><span class="creature-inline-label">ND</span><input type="number" class="creature-nd-input" value="${creature.nd}"></div><div class="creature-inline-stat"><span class="creature-inline-label">Sangue</span><div class="creature-blood-inputs"><input type="number" min="0" value="${creature.blood}"><span class="blood-slash">/</span><input type="number" min="0" value="${creature.bloodMax}"></div></div>`;
    const [ndIn, bCur, bMax] = sr.querySelectorAll("input");
    ndIn.addEventListener("input", () => { creature.nd = ndIn.value; scheduleSaveGmSession(); });
    bCur.addEventListener("input", () => { creature.blood = bCur.value; scheduleSaveGmSession(); });
    bMax.addEventListener("input", () => { creature.bloodMax = bMax.value; scheduleSaveGmSession(); });
    const ab = document.createElement("div"); ab.className = "creature-attacks-block";
    creature.attacks.forEach((attack, idx) => {
      const ar = document.createElement("div"); ar.className = "creature-attack-row";
      const num = document.createElement("span"); num.className = "creature-attack-num"; num.textContent = String(idx + 1).padStart(2, "0");
      const ai = document.createElement("input"); ai.type = "text"; ai.placeholder = `Ataque ${idx + 1}`; ai.value = attack.name;
      ai.addEventListener("input", () => { attack.name = ai.value; scheduleSaveGmSession(); });
      const dg = document.createElement("div"); dg.className = "creature-attack-dice";
      [2, 4, 6, 8, 10, 12, 20].forEach(s => { const d = document.createElement("button"); d.type = "button"; d.className = "dice-btn dmg-btn"; d.textContent = `D${s}`; d.addEventListener("click", () => rollCreatureAttack(creature, attack, s)); dg.append(d); });
      ar.append(num, ai, dg);
      if (creature.attacks.length > 1) {
        const arm = document.createElement("button"); arm.type = "button"; arm.className = "creature-attack-remove"; arm.textContent = "×";
        arm.addEventListener("click", () => { creature.attacks = creature.attacks.filter(a => a.id !== attack.id); renderCreatures(); scheduleSaveGmSession(); });
        ar.append(arm);
      }
      ab.append(ar);
    });
    const addAtk = document.createElement("button"); addAtk.type = "button"; addAtk.className = "small-button"; addAtk.textContent = "+ Adicionar ataque";
    addAtk.addEventListener("click", () => { creature.attacks.push(createCreatureAttack()); renderCreatures(); scheduleSaveGmSession(); });
    ab.append(addAtk);
    const da = document.createElement("textarea"); da.className = "creature-desc-area"; da.rows = 2; da.placeholder = "Notas..."; da.value = creature.description;
    da.addEventListener("input", () => { creature.description = da.value; scheduleSaveGmSession(); });
    body.append(sr, ab, da); card.append(header, body); list.append(card);
  });
}
if ($("#addCreatureBtn")) $("#addCreatureBtn").addEventListener("click", () => { creaturesState.items.push(createCreature()); renderCreatures(); scheduleSaveGmSession(); });
if ($("#hideCreatureRollsToggle")) $("#hideCreatureRollsToggle").addEventListener("change", () => { creaturesState.hideRolls = $("#hideCreatureRollsToggle").checked; scheduleSaveGmSession(); });

// ===== MAPA (Mestre) & EXPLORAÇÃO (Compartilhado) COM VÍNCULO NO OWLBEAR =====
function normalizeNoteItemWithLink(n) {
  const base = normalizeNoteItem(n);
  return {
    ...base,
    linkedItemId: typeof n?.linkedItemId === "string" ? n.linkedItemId : "",
    linkedLabel: typeof n?.linkedLabel === "string" ? n.linkedLabel : ""
  };
}

function normalizeLinkedBoard(raw, fallbackId, fallbackName) {
  const folders = Array.isArray(raw?.folders) && raw.folders.length
    ? raw.folders.map(f => ({
        id: f?.id || genId(),
        name: typeof f?.name === "string" && f.name.trim() ? f.name.trim() : fallbackName,
        notes: Array.isArray(f?.notes) && f.notes.length
          ? f.notes.map(normalizeNoteItemWithLink)
          : [normalizeNoteItemWithLink(createGmNote())]
      }))
    : [{ id: fallbackId, name: fallbackName, notes: [normalizeNoteItemWithLink(createGmNote())] }];
  const activeFolderId = folders.some(f => f.id === raw?.activeFolderId) ? raw.activeFolderId : folders[0].id;
  return { folders, activeFolderId };
}

function getActiveBoardFolder(stateObj, fallbackId, fallbackName) {
  if (!stateObj.folders.length) {
    stateObj.folders = [{ id: fallbackId, name: fallbackName, notes: [normalizeNoteItemWithLink(createGmNote())] }];
  }
  let folder = stateObj.folders.find(f => f.id === stateObj.activeFolderId);
  if (!folder) { folder = stateObj.folders[0]; stateObj.activeFolderId = folder.id; }
  return folder;
}

function syncExplorationChange() {
  broadcast("EXPLORATION_UPDATE", { exploration: explorationState });
  if (isGM) scheduleSaveGmSession();
}

async function linkNoteToSelectedText(note, onSave, rerender) {
  if (!inOwlbear || !OBR.player?.getSelection) {
    alert("Esta função precisa estar rodando dentro do Owlbear Rodeo.");
    return;
  }
  try {
    const selection = await OBR.player.getSelection();
    if (!selection || !selection.length) {
      alert("Selecione primeiro um item de texto no mapa do Owlbear.");
      return;
    }
    const items = await OBR.scene.items.getItems(selection);
    const textItem = items.find(i => i.type === "TEXT");
    if (!textItem) {
      alert("O item selecionado precisa ser um Texto do mapa.");
      return;
    }
    const plainText = textItem.text?.plainText ? textItem.text.plainText.trim().slice(0, 24) : "Texto";
    note.linkedItemId = textItem.id;
    note.linkedLabel = plainText || "Texto";
    onSave();
    rerender();
  } catch (e) {
    console.error("Erro ao vincular texto:", e);
  }
}

async function focusMapItem(itemId) {
  if (!inOwlbear || !itemId) return;
  try {
    const items = await OBR.scene.items.getItems([itemId]);
    if (!items || !items.length) {
      alert("O texto vinculado não foi encontrado nesta cena.");
      return;
    }
    await OBR.player.select([itemId]);
    const bounds = await OBR.scene.items.getItemBounds([itemId]);
    await OBR.viewport.animateToBounds(bounds);
  } catch (e) {
    console.error("Erro ao focar referência no mapa:", e);
  }
}

function buildLinkedNoteCard(opts) {
  const card = buildNoteCard(opts);
  const { note, onSave, onReorder } = opts;

  if (highlightedNoteId && note.id === highlightedNoteId) {
    card.classList.add("highlight-link");
    setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    setTimeout(() => { card.classList.remove("highlight-link"); highlightedNoteId = null; }, 2600);
  }

  const header = card.querySelector(".gm-note-header");
  const removeBtn = card.querySelector(".gm-note-remove");
  if (!header) return card;

  const linkBar = document.createElement("div");
  linkBar.className = "gm-note-link-bar";

  if (note.linkedItemId) {
    const badge = document.createElement("span");
    badge.className = "gm-note-link-badge";
    badge.textContent = `Mapa: ${note.linkedLabel || "Texto"}`;

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "gm-note-tool-btn";
    viewBtn.textContent = "Ver referência";
    viewBtn.title = "Centralizar câmera no texto vinculado do mapa";
    viewBtn.addEventListener("click", () => focusMapItem(note.linkedItemId));

    const unlinkBtn = document.createElement("button");
    unlinkBtn.type = "button";
    unlinkBtn.className = "gm-note-tool-btn";
    unlinkBtn.textContent = "Desvincular";
    unlinkBtn.addEventListener("click", () => {
      note.linkedItemId = "";
      note.linkedLabel = "";
      onSave();
      onReorder.rerender();
    });

    linkBar.append(badge, viewBtn, unlinkBtn);
  } else {
    const linkBtn = document.createElement("button");
    linkBtn.type = "button";
    linkBtn.className = "gm-note-tool-btn";
    linkBtn.textContent = "Vincular ao mapa";
    linkBtn.title = "Vincular esta nota ao texto selecionado no mapa";
    linkBtn.addEventListener("click", () => linkNoteToSelectedText(note, onSave, onReorder.rerender));
    linkBar.append(linkBtn);
  }

  if (removeBtn) header.insertBefore(linkBar, removeBtn);
  else header.append(linkBar);

  return card;
}

function renderLinkedFoldersBar(rootSel, stateObj, fallbackId, fallbackName, onRender, onSave) {
  const root = $(rootSel); if (!root) return; root.innerHTML = "";
  const active = getActiveBoardFolder(stateObj, fallbackId, fallbackName);
  stateObj.folders.forEach(folder => {
    const tab = document.createElement("div");
    tab.className = "gm-folder-tab" + (folder.id === active.id ? " active" : "");
    tab.addEventListener("click", () => { stateObj.activeFolderId = folder.id; onRender(); onSave(); });
    const nameSpan = document.createElement("span"); nameSpan.textContent = folder.name; tab.append(nameSpan);
    const actions = document.createElement("span"); actions.className = "gm-folder-actions";
    const renameBtn = document.createElement("button"); renameBtn.type = "button"; renameBtn.className = "gm-folder-icon-btn"; renameBtn.textContent = "✎";
    renameBtn.addEventListener("click", e => { e.stopPropagation(); const n = prompt("Nome da pasta:", folder.name); if (n && n.trim()) { folder.name = n.trim(); onRender(); onSave(); } });
    actions.append(renameBtn);
    if (stateObj.folders.length > 1) {
      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "gm-folder-icon-btn del"; delBtn.textContent = "×";
      delBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (!confirm(`Excluir a pasta "${folder.name}"?`)) return;
        stateObj.folders = stateObj.folders.filter(f => f.id !== folder.id);
        stateObj.activeFolderId = stateObj.folders[0].id;
        onRender(); onSave();
      });
      actions.append(delBtn);
    }
    tab.append(actions); root.append(tab);
  });
}

function renderMapNotes() {
  const board = $("#mapNotesBoard"); if (!board) return; disconnectNoteObservers();
  const folder = getActiveBoardFolder(mapState, "map-default", "Geral");
  renderLinkedFoldersBar("#mapFoldersList", mapState, "map-default", "Geral", renderMapNotes, scheduleSaveGmSession);
  board.innerHTML = "";
  folder.notes.forEach(note => {
    board.append(buildLinkedNoteCard({
      note, listRef: folder.notes, placeholder: "segredos do mapa (apenas Mestre)...", boardSelector: "#mapNotesBoard", onSave: scheduleSaveGmSession,
      onRemove: () => {
        if (folder.notes.length > 1 && !confirm("Remover esta nota?")) return;
        folder.notes = folder.notes.filter(n => n.id !== note.id);
        if (!folder.notes.length) folder.notes.push(normalizeNoteItemWithLink(createGmNote()));
        renderMapNotes(); scheduleSaveGmSession();
      },
      onReorder: { getDragged: () => draggedMapNoteId, setDragged: (id) => { draggedMapNoteId = id; }, rerender: renderMapNotes }
    }));
  });
}

function renderExplorationNotes() {
  const board = $("#explorationNotesBoard"); if (!board) return; disconnectNoteObservers();
  const folder = getActiveBoardFolder(explorationState, "exp-default", "Descobertas");
  renderLinkedFoldersBar("#explorationFoldersList", explorationState, "exp-default", "Descobertas", renderExplorationNotes, syncExplorationChange);
  board.innerHTML = "";
  folder.notes.forEach(note => {
    board.append(buildLinkedNoteCard({
      note, listRef: folder.notes, placeholder: "registro de exploração e descobertas...", boardSelector: "#explorationNotesBoard", onSave: syncExplorationChange,
      onRemove: () => {
        if (folder.notes.length > 1 && !confirm("Remover esta nota?")) return;
        folder.notes = folder.notes.filter(n => n.id !== note.id);
        if (!folder.notes.length) folder.notes.push(normalizeNoteItemWithLink(createGmNote()));
        renderExplorationNotes(); syncExplorationChange();
      },
      onReorder: { getDragged: () => draggedExplorationNoteId, setDragged: (id) => { draggedExplorationNoteId = id; }, rerender: renderExplorationNotes }
    }));
  });
}

if ($("#addMapFolder")) $("#addMapFolder").addEventListener("click", () => {
  const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return;
  const f = { id: genId(), name: n.trim(), notes: [normalizeNoteItemWithLink(createGmNote())] };
  mapState.folders.push(f); mapState.activeFolderId = f.id; renderMapNotes(); scheduleSaveGmSession();
});
if ($("#addMapNote")) $("#addMapNote").addEventListener("click", () => {
  const f = getActiveBoardFolder(mapState, "map-default", "Geral");
  f.notes.push(normalizeNoteItemWithLink(createGmNote())); renderMapNotes(); scheduleSaveGmSession();
});
if ($("#addExplorationFolder")) $("#addExplorationFolder").addEventListener("click", () => {
  const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return;
  const f = { id: genId(), name: n.trim(), notes: [normalizeNoteItemWithLink(createGmNote())] };
  explorationState.folders.push(f); explorationState.activeFolderId = f.id; renderExplorationNotes(); syncExplorationChange();
});
if ($("#addExplorationNote")) $("#addExplorationNote").addEventListener("click", () => {
  const f = getActiveBoardFolder(explorationState, "exp-default", "Descobertas");
  f.notes.push(normalizeNoteItemWithLink(createGmNote())); renderExplorationNotes(); syncExplorationChange();
});

function findNoteByLinkedItem(stateObj, itemId) {
  for (const folder of stateObj.folders) {
    const found = folder.notes.find(n => n.linkedItemId === itemId);
    if (found) return { folder, note: found };
  }
  return null;
}

function registerMapContextMenus() {
  if (!inOwlbear || !OBR.contextMenu?.create) return;

  OBR.contextMenu.create({
    id: "com.demono.open-exploration-note",
    icons: [{
      icon: "/demono-owlbear/icon.svg",
      label: "Abrir em Exploração (Demono)",
      filter: { every: [{ key: "type", value: "TEXT" }] }
    }],
    onClick: async (context) => {
      const textItem = context.items?.[0];
      if (!textItem) return;
      const match = findNoteByLinkedItem(explorationState, textItem.id);
      if (match) {
        explorationState.activeFolderId = match.folder.id;
        highlightedNoteId = match.note.id;
      } else {
        alert("Nenhuma nota de Exploração vinculada a este texto.");
        return;
      }
      if (OBR.action?.open) await OBR.action.open();
      selectPlayerTab("exploration", lastParty);
    }
  });

  if (isGM) {
    OBR.contextMenu.create({
      id: "com.demono.open-map-secret",
      icons: [{
        icon: "/demono-owlbear/icon.svg",
        label: "Abrir segredo no Mapa (Demono)",
        filter: { every: [{ key: "type", value: "TEXT" }] }
      }],
      onClick: async (context) => {
        const textItem = context.items?.[0];
        if (!textItem) return;
        const match = findNoteByLinkedItem(mapState, textItem.id);
        if (match) {
          mapState.activeFolderId = match.folder.id;
          highlightedNoteId = match.note.id;
        } else {
          alert("Nenhum segredo de Mapa vinculado a este texto.");
          return;
        }
        if (OBR.action?.open) await OBR.action.open();
        selectPlayerTab("map", lastParty);
      }
    });
  }
}