import OBR from "https://esm.sh/@owlbear-rodeo/sdk@3.1.0";

const NAMESPACE = "com.demono.character-sheet/data";
const SLOTS_NAMESPACE = "com.demono.character-sheet/slots";
const GM_NOTES_NAMESPACE = "com.demono.character-sheet/gm-notes";
const SHELTER_NAMESPACE = "com.demono.character-sheet/shelter";
const CONSULTA_NAMESPACE = "com.demono.character-sheet/consulta";
const ROLLS_NAMESPACE = "com.demono.character-sheet/rolls";
const CREATURES_NAMESPACE = "com.demono.character-sheet/creatures";
const TABLES_NAMESPACE = "com.demono.character-sheet/tables";
const CITY_NAMESPACE = "com.demono.character-sheet/city";
const DUNGEON_NAMESPACE = "com.demono.character-sheet/dungeon";
const GM_SESSION_BACKUP_KEY = "demono-gm-session-backup";
const MAX_ROLL_HISTORY = 50;
const MAX_CHARACTER_SLOTS = 2;

const PORTRAITS_M = Array.from({ length: 20 }, (_, i) => `./retratos/retrato-m-${String(i + 1).padStart(2, "0")}.webp`);
const PORTRAITS_F = Array.from({ length: 20 }, (_, i) => `./retratos/retrato-f-${String(i + 1).padStart(2, "0")}.webp`);
const ALL_PORTRAITS = [...PORTRAITS_M, ...PORTRAITS_F];
const DEFAULT_PORTRAIT = "./retratos/retrato-m-01.webp";

const namesM = [
  "Adalberto","Agnaldo","Alarico","Ambrose","Anselmo","Aparício","Arquibaldo","Astolfo","Aziel","Balduíno",
  "Basílio","Benvindo","Bonifácio","Celestino","Domiciano","Eleutério","Eliseu","Eulógio","Eustáquio","Evaristo",
  "Ezequiel","Firmino","Flaviano","Florenciano","Floriano","Godofredo","Gonçalo","Heráclio","Hermínio","Hilário",
  "Isidoro","Ismael","Lázaro","Lélio","Liberato","Maximiliano","Melquíades","Narciso","Olegário","Orfeu",
  "Quintiliano","Simão","Teobaldo","Teodoro","Teófilo","Timoteo","Ubaldo","Ulpiano","Valdemar","Waldemiro"
];

const namesF = [
  "Agnes","Aldegundes","Alma","Amalberga","Amaranta","Ariadne","Azeneth","Belisanda","Belisária","Brígida",
  "Carolaine","Cassandra","Celsina","Dandara","Endelísia","Erminilda","Esmeralda","Eufrozina","Eustóquia","Filomela",
  "Florência","Galdina","Gertrudes","Godelinda","Graciana","Graciolinda","Herenilda","Hermengarda","Idalina","Ildefonsa",
  "Iracema","Isolda","Leocádia","Marigold","Melisande","Nadine","Ozilda","Petronila","Querubina","Salomé",
  "Serafina","Severina","Sidônia","Teodósia","Ubalina","Udalinda","Valdina","Viridiana","Vitalina","Zenaida"
];

const pasts = ["Adestrador(a) de Animais","Pedreiro","Artista de rua","Batedor(a) de carteira","Caçador(a) de ratos","Cartomante","Coveiro(a)","Cozinheiro(a)","Curandeiro(a)","Cata-bosta","Fazendeiro(a)","Ferreiro(a)","Coureiro","Herbalista","Lenhador(a)","Mendigo(a)","Mineiro(a)","Pastor(a) de animais","Pescador(a)","Tocheiro(a)"];
const deformities = ["Nascido sem orelhas","Língua dividida como serpente","Olhos de tamanhos diferentes","Grande cicatriz aparente","Cicatrizes de queimaduras cobrindo partes do corpo","Cheiro estranho e ruim","Pele marcada de tatuagens","Manchas vermelhas no pescoço e rosto","Pele pálida, aparência cadavérica","Sobrancelha grossa única","Excesso de pelo","Pequena cauda","Grandes verrugas","Dedos extras nas mãos e pés","Dedos a menos numa mão","Pele de textura escamosa","Olho de vidro","Pequena corcunda","Nariz muito grande e curvo","Dedos fundidos nas mãos"];

const DEFAULT_WEAPONS = [
  "Adaga d4 (Corpo a corpo / Arremesso) | 1","Porrete d4 (Corpo a corpo) | 1","Espada Curta d4 (Corpo a corpo) | 1","Adaga d4 (Corpo a corpo / Arremesso) | 1","Porrete d4 (Corpo a corpo) | 1","Espada Curta d4 (Corpo a corpo) | 1","Foice d4 (Corpo a corpo) | 1","Cajado d4 (Corpo a corpo) | 1","Funda d4 (Corpo a corpo) | 1","Lança d6 (Corpo a corpo / Arremesso) | 1","Espada Longa d6 (Corpo a corpo) | 1","Maça d6 (Corpo a corpo) | 1","Lança d6 (Corpo a corpo / Arremesso) | 1","Espada Longa d6 (Corpo a corpo) | 1","Maça d6 (Corpo a corpo) | 1","Machado d6 (Corpo a corpo) | 1","Mangual d6 (Corpo a corpo) | 1","Arco Longo d6 (Duas mãos, projétil) | 1","Besta d8 (Duas mãos, lento, projétil, recarregar) | 2","Machado de Guerra d8 (Corpo a corpo, pesado, duas mãos) | 2"
];
const DEFAULT_ARMORS = [
  "Sem armadura | -","Sem armadura | -","Sem armadura | -","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro +1 | 1","Couro batido +2 | 1","Couro batido +2 | 1","Couro batido +2 | 1","Placa de metal +3 (-1 Agilidade, pesada, barulhenta) | 2","Escudo Madeira +1 (Aparar) | 1","Escudo Madeira +1 (Aparar) | 1","Escudo Madeira +1 (Aparar) | 1"
];
const DEFAULT_EQUIPMENT = [
  "Algemas | 1","Ânfora de óleo (500ml, 6h) | 1","Artefato de Feitiçaria (1 feitiço) | 1","Bastão de madeira (3 metros) | 1","Corda (15m) | 1","Curativos (kit básico, 1 ferimento grave) | 1","Escada (3m, corda com degraus de ripa) | 2","Espelho (pequeno, feito de aço) | 1","Estrepes (10 un, dano d4) | 1","Ferramentas de chaveiro | 1","Gancho de escalada | 2","Giz | -","Graxa (gordura, 1 colher, 20g) | 1","Lampião a óleo | 1","Martelo (pequeno) | 1","Pé de Cabra | 1","Pederneira (pedra e aço) | 1","Pinos de ferro (12 un) | 1","Saco (capacidade 5 itens) | 1","Tochas (5 un, 1h) | 1"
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
  "Adaga d4 | 5 | 1 | item | Ferreiro",
  "Espada Curta d4 | 5 | 1 | item | Ferreiro",
  "Lança d6 | 10 | 1 | item | Ferreiro",
  "Espada Longa d6 | 10 | 1 | item | Ferreiro",
  "Machado d6 | 10 | 1 | item | Ferreiro",
  "Machado de Guerra d8 | 20 | 2 | item | Ferreiro",
  "Arco Longo d6 | 20 | 1 | item | Ferreiro",
  "Besta d8 | 30 | 2 | item | Ferreiro",
  "20 Flechas | 10 | 1 | item | Ferreiro",
  "Arm. Peles (+1) | 10 | 1 | item | Ferreiro",
  "Arm. Couraça (+2) | 20 | 2 | item | Ferreiro",
  "Arm. Placas Metal (+3, -1 Agi) | 40 | 3 | item | Ferreiro",
  "Escudo Madeira (+1) | 10 | 1 | item | Ferreiro",
  "Ração de viagem (1 dia) | 1 | 1 | item | Taverna",
  "Caneca de cerveja azeda | 1 | - | servico | Taverna",
  "Refeição quente | 2 | - | servico | Taverna",
  "Estadia (1 dia) | 5 | - | servico | Taverna",
  "Tochas (5 un, 1h) | 5 | 1 | item | Taverna",
  "Artefato de Feitiçaria (1 feitiço) | 25 | 1 | item | Feitiçaria",
  "Ânfora de óleo (500ml, 6h) | 5 | 1 | item | Feitiçaria",
  "Curativos (kit básico) | 5 | 1 | item | Capela",
  "Bênção menor (cura 1 Sangue) | 10 | - | servico | Capela",
  "Purificação (remove 1 Corrupção) | 25 | - | servico | Capela",
  "Companhia simples | 5 | - | servico | Bordel",
  "Noite completa | 15 | - | servico | Bordel"
];

function createDefaultShops() {
  return [
    { id: "shop-ferreiro", name: "Ferreiro", desc: "Compra e venda de armas e armaduras", category: "Ferreiro", visible: true, items: [] },
    { id: "shop-taverna", name: "Taverna", desc: "Suprimentos e estadia por dia", category: "Taverna", visible: true, items: [] },
    { id: "shop-feiticeiro", name: "Feiticeiro", desc: "Itens de feitiçaria disponíveis", category: "Feitiçaria", visible: false, items: [] },
    { id: "shop-bordel", name: "Bordel", desc: "Valor dos serviços", category: "Bordel", visible: false, items: [] },
    { id: "shop-capela", name: "Capela", desc: "Serviços e curas disponíveis", category: "Capela", visible: true, items: [] }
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
let citySaveTimer = null;

let dungeonState = {
  turn: 0,
  torch: 6,
  marchCols: 1,
  marchOrder: Array(6).fill(""),
  notes: ""
};
let dungeonSaveTimer = null;

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

let character = null;
let mySlots = [];
let activeSlotIndex = 0;
let inOwlbear = false;
let isGM = false;
let myPlayerId = null;
let viewingPlayerId = "self-0";
let saveTimer = null;
let portraitFilter = "all";

let gmNotes = [];
let gmFolders = [];
let activeGmFolderId = "default";
let gmNotesSaveTimer = null;
let draggedNoteId = null;

let shelterState = { chest: [], chestGold: 0, folders: [], activeFolderId: "chest" };
let shelterSaveTimer = null;
let draggedShelterNoteId = null;

let consultaMarkdown = "# **Consulta Rápida**\n\n# **1. Atributos e Testes**\n\n**D20 + Atributo ≥ Nível de Desafio (ND)**\n\n**Físico:** Golpear, resistir, carregar, sobreviver\n\n**Agilidade:** Esquivar, correr, mirar, escapar\n\n**Vontade:** Feitiçaria, resistir à loucura, intimidar\n\n| | Nível de Desafio (ND) |\n| :--- | :--- |\n| 6 | Ridículo |\n| 9 | Fácil |\n| 12 | Normal |\n| 15 | Perigoso |\n| 18+ | Mortal |\n\n# **2. Feitiçaria**\n\nPersonagem deve segurar o artefato, gastar 1pt sangue e concentrar por 1 turno.\n\nPode usar mais Pontos de Sangue para potencializar o feitiço, aumentando o efeito ou ganhando bônus de +1 no teste por sangue gasto.\n\nEm caso de falha, o feitiço não funciona e gera algum tipo de catástrofe. O personagem também ganha 1 pt corrupção.\n\nExiste 1 chance em 6 de receber 1 pt de corrupção a cada ritual.\n\n# **3. Tabela de Armas**\n\n| Arma | Dano | Carga | Característica | Valor |\n| :--- | :--- | :--- | :--- | :--- |\n| Desarmado | d2 | - | - | - |\n| Adaga, Porrete, Espada Curta, Foice, Cajado, Funda etc | d4 | 1 | Corpo a corpo / Arremesso | 5 |\n| Lança, Espada Longa, Maça, Machado, Mangual, etc | d6 | 1 | Corpo a corpo / Arremesso | 10 |\n| Alabarda, Martelo de Guerra, Machado de Guerra, Espada Larga, etc | d8 | 2 | Corpo a corpo, pesado, duas mãos | 20 |\n| Arco Longo | d6 | 1 | Duas mãos, projétil | 20 |\n| Besta (1 turno para recarregar) | d8 | 2 | Duas mãos, lento, projétil, recarregar | 30 |\n| 20 Flechas | | 1 | Munição | 10 |\n| 10 Virotes | | 1 | Munição | 10 |\n\n*Armas improvisadas causam dano d4.*\n\n# **4. Tabela de Armaduras**\n\n| Armadura | Proteção | Carga | Característica | Valor |\n| :--- | :--- | :--- | :--- | :--- |\n| Sem armadura | - | - | - | - |\n| Arm. Peles | +1 | 1 | - | 10 |\n| Arm. Couraça | +2 | 2 | - | 20 |\n| Arm. com Placas Metal | +3, -1 Agilidade | 3 | Pesada, barulhenta | 40 |\n| Escudo Madeira | +1 | 1 | Aparar | 10 |\n\n*Pode usar escudo para absorver todo o dano de um ataque, mas ele irá quebrar.*\n\n# **5. Equipamentos de exploração**\n\n| Equipamento | Carga | Valor |\n| :--- | :--- | :--- |\n| Algemas | 1 | 10 |\n| Ânfora de óleo (500ml, 6h) | 1 | 5 |\n| Artefato de Feitiçaria (1 feitiço) | 1 | 25 |\n| Bastão de madeira (3 metros) | 1 | 5 |\n| Corda (15m) | 1 | 5 |\n| Curativos (kit básico, 1 ferimento grave) | 1 | 5 |\n| Espelho (pequeno, feito de aço) | 1 | 5 |\n| Estrepes (10 un, dano d4) | 1 | 5 |\n| Ferramentas de chaveiro | 1 | 25 |\n| Gancho de escalada | 2 | 10 |\n| Giz | - | 1 |\n| Graxa (gordura, 1 colher, 20g) | 1 | 1 |\n| Lampião a óleo | 1 | 10 |\n| Martelo (pequeno) | 1 | 10 |\n| Mochila (capacidade 16 itens) | - | 5 |\n| Pé de Cabra | 1 | 10 |\n| Pederneira (pedra e aço) | 1 | 1 |\n| Pinos de ferro (12 un) | 1 | 10 |\n| Saco (capacidade 5 itens) | 1 | 5 |\n| Tochas (5 un, 1h) | 1 | 5 |\n| Ração de viagem (1 dia, para 1 pessoa) | 1 | 1 |\n| Escada (3m, corda com degraus de ripa) | 2 | 10 |";
let consultaEditing = false;
let consultaSearchTerm = "";
let rollHistory = [];
let diceAnimTimer = null;
let diceHideTimer = null;
let creaturesState = { hideRolls: false, items: [] };
let creaturesSaveTimer = null;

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

function normalizeTables(raw) {
  const toList = (arr, fallback) => {
    if (!Array.isArray(arr)) return [...fallback];
    const cleaned = arr.map(x => String(x || "").trim()).filter(Boolean);
    return cleaned.length ? cleaned : [...fallback];
  };
  return {
    weapons: toList(raw?.weapons, DEFAULT_WEAPONS),
    armors: toList(raw?.armors, DEFAULT_ARMORS),
    equipment: toList(raw?.equipment, DEFAULT_EQUIPMENT),
    traumas: toList(raw?.traumas, DEFAULT_TRAUMAS)
  };
}

async function loadTables() {
  try {
    let raw = null;
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[TABLES_NAMESPACE];
    } else {
      const s = localStorage.getItem("demono-tables");
      raw = s ? JSON.parse(s) : null;
    }
    customTables = normalizeTables(raw);
  } catch (e) {
    console.error(e);
    customTables = normalizeTables(null);
  }
  populateTablesEditor();
}

async function saveTables() {
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-tables", JSON.stringify(customTables));
    if (inOwlbear && OBR.room?.setMetadata) {
      await OBR.room.setMetadata({ [TABLES_NAMESPACE]: customTables });
    }
  } catch (e) {
    console.error(e);
  }
}

function populateTablesEditor() {
  const w = $("#tableWeaponsInput");
  const a = $("#tableArmorsInput");
  const eq = $("#tableEquipmentInput");
  const tr = $("#tableTraumasInput");
  if (w) w.value = customTables.weapons.join("\n");
  if (a) a.value = customTables.armors.join("\n");
  if (eq) eq.value = customTables.equipment.join("\n");
  if (tr) tr.value = customTables.traumas.join("\n");
}

function blankCharacter() {
  return {
    name: "", age: "", past: "", deformity: "",
    portrait: DEFAULT_PORTRAIT,
    level: 1, xp: 0,
    physical: 0, agility: 0, will: 0, blood: 1, bloodMax: 1,
    weaponRight: "", weaponRightLoad: "", weaponLeft: "", weaponLeftLoad: "",
    armor: "", armorRd: 0, armorLoad: "", traumas: Array(6).fill(""),
    corruption: 0, inventory: [], wealth: 0, notes: ""
  };
}

function normalizeCharacter(raw) {
  const base = blankCharacter();
  if (!raw || typeof raw !== "object") return base;
  const merged = { ...base, ...raw };
  if (raw.bloodMax === undefined || raw.bloodMax === null || raw.bloodMax === "") {
    merged.bloodMax = Number(raw.blood) || base.bloodMax;
  }
  if (!merged.portrait || typeof merged.portrait !== "string") merged.portrait = DEFAULT_PORTRAIT;
  merged.level = Number(raw.level) || 1;
  merged.xp = Number(raw.xp) || 0;
  if (raw.notes === undefined || raw.notes === null) merged.notes = "";
  merged.armorRd = raw.armorRd !== undefined && raw.armorRd !== null && raw.armorRd !== "" ? Number(raw.armorRd) || 0 : 0;
  merged.traumas = Array.isArray(raw.traumas) ? raw.traumas.slice(0, 6) : Array(6).fill("");
  while (merged.traumas.length < 6) merged.traumas.push("");
  merged.inventory = Array.isArray(raw.inventory) ? raw.inventory : [];
  merged.corruption = Math.max(0, Math.min(36, Number(raw.corruption) || 0));
  merged.wealth = Number(raw.wealth) || 0;
  return merged;
}

function generatedCharacter() {
  const c = blankCharacter();
  const isFemale = die(2) === 1;
  c.name = pick(isFemale ? namesF : namesM);
  c.portrait = pick(isFemale ? PORTRAITS_F : PORTRAITS_M);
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
  return c;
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
  const armorLoadVal = parseLoadValue(c.armorLoad);
  const gearLoad = parseLoadValue(c.weaponLeftLoad) + parseLoadValue(c.weaponRightLoad) + armorLoadVal;
  const totalLoad = invLoad + gearLoad;
  const physical = Number(c.physical) || 0;
  const maxLoad = 9 + physical;
  const excess = Math.max(0, totalLoad - maxLoad);
  const armorPenalty = armorLoadVal >= 2 ? 1 : 0;
  return { totalLoad, maxLoad, excess, armorPenalty };
}

function getAttrPenalty(attrKey, charObj) {
  const { excess, armorPenalty } = getLoadMetrics(charObj);
  return attrKey === "agility" ? excess + armorPenalty : excess;
}

function getEncumbranceMessage(excess) {
  if (excess <= 0) return "";
  if (excess <= 3) return "Sobrecarga leve. Aumenta o cansaço.";
  if (excess <= 6) return "Sobrecarga moderada. Reduz o deslocamento pela metade.";
  return "Sobrecarga pesada. Personagem não consegue andar.";
}

function updateBloodIndicator() {
  const bloodAttr = $("#bloodAttribute");
  const deadIcon = $("#bloodDeadIcon");
  if (!bloodAttr || !character) return;
  const isDead = Number(character.blood) <= 0;
  bloodAttr.classList.toggle("blood-dead", isDead);
  if (deadIcon) deadIcon.hidden = !isDead;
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
    if (excess > 0) msgs.push(`Sobrecarga. Penalidade de -${formattedExcess} nos testes. ${getEncumbranceMessage(excess)}`);
    if (armorPenalty > 0) msgs.push(`Armadura pesada (Carga 2+): -1 em Agilidade.`);
    alertEl.textContent = msgs.join(" ");
    alertEl.hidden = msgs.length === 0;
  }

  $$("[data-penalty]").forEach(el => {
    const key = el.dataset.penalty;
    const pen = getAttrPenalty(key, character);
    if (pen > 0) {
      const fmtPen = Number.isInteger(pen) ? pen : Number(pen.toFixed(1));
      el.textContent = `-${fmtPen}`;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  });
}

function hasLocalBackup() {
  try {
    return Boolean(localStorage.getItem("demono-slots-backup") || localStorage.getItem("demono-character-backup"));
  } catch {
    return false;
  }
}

function hasGmSessionBackup() {
  try { return Boolean(localStorage.getItem(GM_SESSION_BACKUP_KEY)); } catch { return false; }
}

function saveGmSessionBackup() {
  if (!isGM) return;
  try {
    const payload = {
      savedAt: Date.now(),
      gmNotes: { folders: gmFolders, activeFolderId: activeGmFolderId },
      creatures: creaturesState,
      consulta: consultaMarkdown,
      shelter: shelterState,
      tables: customTables,
      city: cityState,
      dungeon: dungeonState
    };
    localStorage.setItem(GM_SESSION_BACKUP_KEY, JSON.stringify(payload));
    const btn = $("#restoreGmSessionBtn");
    if (btn) btn.hidden = false;
  } catch (e) { console.error(e); }
}

function applyReadOnlyUI() {
  const onPlayers = viewingPlayerId === "players";
  const onNotes = viewingPlayerId === "gm-notes";
  const onDungeon = viewingPlayerId === "dungeon";
  const onShelter = viewingPlayerId === "shelter";
  const onConsulta = viewingPlayerId === "consulta";
  const onRolls = viewingPlayerId === "rolls";
  const onCreatures = viewingPlayerId === "creatures";
  const onCity = viewingPlayerId === "city";
  const onSheet = !(onPlayers || onNotes || onDungeon || onShelter || onConsulta || onRolls || onCreatures || onCity);

  const sheet = $(".sheet");
  if (sheet) sheet.hidden = !onSheet;
  const playersView = $("#playersView"); if (playersView) playersView.hidden = !onPlayers;
  const notesView = $("#gmNotesView"); if (notesView) notesView.hidden = !onNotes;
  const dungeonView = $("#dungeonView"); if (dungeonView) dungeonView.hidden = !onDungeon;
  const shelterView = $("#shelterView"); if (shelterView) shelterView.hidden = !onShelter;
  const consultaView = $("#consultaView"); if (consultaView) consultaView.hidden = !onConsulta;
  const rollsView = $("#rollsView"); if (rollsView) rollsView.hidden = !onRolls;
  const creaturesView = $("#creaturesView"); if (creaturesView) creaturesView.hidden = !onCreatures;
  const cityView = $("#cityView"); if (cityView) cityView.hidden = !onCity;

  const ro = isReadOnly();
  if (sheet) sheet.classList.toggle("readonly", ro);

  const backBar = $("#gmBackBar"); if (backBar) backBar.hidden = !(isGM && ro && onSheet);
  const sheetActionsBar = $("#sheetActionsBar"); if (sheetActionsBar) sheetActionsBar.hidden = ro || !onSheet;
  const restoreBtn = $("#restoreBackupBtn"); if (restoreBtn) restoreBtn.hidden = ro || !onSheet || !hasLocalBackup();
  const restoreGmBtn = $("#restoreGmSessionBtn"); if (restoreGmBtn) restoreGmBtn.hidden = !isGM || !hasGmSessionBackup();
  const deleteSlotBtn = $("#deleteSlotBtn"); if (deleteSlotBtn) deleteSlotBtn.hidden = ro || !onSheet || mySlots.length <= 1;
  const badge = $("#gmViewBadge"); if (badge) badge.hidden = !ro || !onSheet;

  $$("[data-field]").forEach(el => { el.disabled = ro; });
  $$(".sheet .dice-btn").forEach(el => { el.disabled = ro; });
  const portraitBtn = $("#portraitBtn"); if (portraitBtn) portraitBtn.disabled = ro;
  const genBtn = $("#generate"); if (genBtn) genBtn.disabled = ro;
  const rollTraumaBtn = $("#rollTraumaBtn"); if (rollTraumaBtn) rollTraumaBtn.disabled = ro;
  const impBtn = $("#import"); if (impBtn) impBtn.disabled = isGM ? false : ro;
  const addBtn = $("#addItem"); if (addBtn) addBtn.disabled = ro;
}

function updateField(key, value) {
  if (!character || isReadOnly()) return;
  character[key] = value;
  if (key === "physical" || key === "weaponLeftLoad" || key === "weaponRightLoad" || key === "armorLoad") updateLoadSummary();
  if (key === "blood") updateBloodIndicator();
  if (key === "name") updateGMPanel([]);
  scheduleSave();
}

function renderPortrait() {
  const img = $("#portraitImg");
  if (!img || !character) return;
  img.src = character.portrait || DEFAULT_PORTRAIT;
  img.onerror = () => { img.onerror = null; img.src = DEFAULT_PORTRAIT; };
}

function render() {
  character = normalizeCharacter(character);
  $$("[data-field]").forEach(el => {
    const key = el.dataset.field;
    el.value = character[key] ?? "";
  });
  renderPortrait();
  renderTraumas();
  renderCorruption();
  renderInventory();
  updateLoadSummary();
  updateBloodIndicator();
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
  showDiceOverlay({ label: `${getCurrentCharacterName()} — Trauma`, sides: list.length, finalDie: idx + 1, detail, isDamage: true });
  recordRoll({ kind: "Trauma da Corrupção", formula: `d${list.length} (${idx + 1}) — ${traumaText}`, total: idx + 1, isDamage: true });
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
    b.setAttribute("aria-label", `Marca ${i}`);
    b.title = `Marca ${i}`;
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
    name.addEventListener("input", () => { if (!isReadOnly()) { character.inventory[i].name = name.value; scheduleSave(); } });
    const load = document.createElement("input");
    load.value = item.load ?? "";
    load.placeholder = "Carga";
    load.disabled = ro;
    load.addEventListener("input", () => { if (!isReadOnly()) { character.inventory[i].load = load.value; updateLoadSummary(); scheduleSave(); } });
    const toChestBtn = document.createElement("button");
    toChestBtn.type = "button";
    toChestBtn.className = "move-item-btn";
    toChestBtn.textContent = "→ Baú";
    toChestBtn.hidden = ro;
    toChestBtn.addEventListener("click", async () => {
      if (isReadOnly()) return;
      const [moved] = character.inventory.splice(i, 1);
      shelterState.chest.push({ name: moved?.name ?? "", load: moved?.load ?? "" });
      renderInventory(); updateLoadSummary(); scheduleSave();
      await saveShelter();
      if (viewingPlayerId === "shelter") renderShelterChest();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "×";
    remove.disabled = ro;
    remove.addEventListener("click", () => {
      if (isReadOnly()) return;
      character.inventory.splice(i, 1);
      renderInventory(); updateLoadSummary(); scheduleSave();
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
    localStorage.setItem("demono-character-backup", JSON.stringify(character));
    localStorage.setItem("demono-slots-backup", JSON.stringify(mySlots));
    localStorage.setItem("demono-character", JSON.stringify(mySlots[0]));
    localStorage.setItem("demono-slots", JSON.stringify(mySlots));
    if (inOwlbear) {
      await OBR.player.setMetadata({
        [NAMESPACE]: mySlots[0],
        [SLOTS_NAMESPACE]: mySlots
      });
    }
    const restoreBtn = $("#restoreBackupBtn");
    if (restoreBtn && !isReadOnly() && viewingPlayerId.startsWith("self")) {
      restoreBtn.hidden = !hasLocalBackup();
    }
  } catch (e) { console.error(e); }
}

async function loadCharacter() {
  try {
    let slots = null;
    let legacy = null;
    if (inOwlbear) {
      const meta = await OBR.player.getMetadata();
      if (Array.isArray(meta?.[SLOTS_NAMESPACE]) && meta[SLOTS_NAMESPACE].length) slots = meta[SLOTS_NAMESPACE];
      if (meta?.[NAMESPACE]) legacy = meta[NAMESPACE];
    } else {
      const rawSlots = localStorage.getItem("demono-slots");
      if (rawSlots) slots = JSON.parse(rawSlots);
      const raw = localStorage.getItem("demono-character");
      if (raw) legacy = JSON.parse(raw);
    }
    if (Array.isArray(slots) && slots.length) {
      mySlots = slots.slice(0, MAX_CHARACTER_SLOTS).map(normalizeCharacter);
    } else if (legacy) {
      mySlots = [normalizeCharacter(legacy)];
    } else {
      mySlots = [blankCharacter()];
    }
  } catch (e) {
    console.error(e);
    mySlots = [blankCharacter()];
  }
  activeSlotIndex = 0;
  character = mySlots[0];
  render();
}

/* Modal de retratos */
function renderPortraitGrid() {
  const grid = $("#portraitGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const list = portraitFilter === "m" ? PORTRAITS_M : (portraitFilter === "f" ? PORTRAITS_F : ALL_PORTRAITS);
  list.forEach(src => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "portrait-option" + (character?.portrait === src ? " selected" : "");
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Retrato";
    img.loading = "lazy";
    btn.append(img);
    btn.addEventListener("click", () => {
      if (isReadOnly() || !character) return;
      character.portrait = src;
      renderPortrait();
      scheduleSave();
      const modal = $("#portraitModal");
      if (modal) modal.hidden = true;
    });
    grid.append(btn);
  });
}

const portraitBtnEl = $("#portraitBtn");
const portraitModalEl = $("#portraitModal");
const portraitModalCloseEl = $("#portraitModalClose");
if (portraitBtnEl && portraitModalEl) {
  portraitBtnEl.addEventListener("click", () => {
    if (isReadOnly()) return;
    renderPortraitGrid();
    portraitModalEl.hidden = false;
  });
}
if (portraitModalCloseEl && portraitModalEl) {
  portraitModalCloseEl.addEventListener("click", () => { portraitModalEl.hidden = true; });
}
if (portraitModalEl) {
  portraitModalEl.addEventListener("click", (e) => {
    if (e.target === portraitModalEl) portraitModalEl.hidden = true;
  });
}
$$("[data-portrait-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    portraitFilter = btn.dataset.portraitFilter;
    $$("[data-portrait-filter]").forEach(b => b.classList.toggle("active", b === btn));
    renderPortraitGrid();
  });
});

function selectPlayerTab(playerId, party) {
  if (isViewingSelf()) mySlots[activeSlotIndex] = character;
  viewingPlayerId = playerId;

  if (playerId === "players") { applyReadOnlyUI(); renderPlayersList(party); updateGMPanel(party); return; }
  if (playerId === "gm-notes") { applyReadOnlyUI(); renderGmNotes(); updateGMPanel(party); return; }
  if (playerId === "dungeon") { applyReadOnlyUI(); renderDungeon(); updateGMPanel(party); return; }
  if (playerId === "shelter") { applyReadOnlyUI(); renderShelter(); updateGMPanel(party); return; }
  if (playerId === "consulta") { applyReadOnlyUI(); renderConsulta(); updateGMPanel(party); return; }
  if (playerId === "rolls") { applyReadOnlyUI(); renderRolls(); updateGMPanel(party); return; }
  if (playerId === "creatures") { applyReadOnlyUI(); renderCreatures(); updateGMPanel(party); return; }
  if (playerId === "city") { applyReadOnlyUI(); renderCity(); updateGMPanel(party); return; }

  if (playerId === "self-0" || playerId === "self") {
    activeSlotIndex = 0; viewingPlayerId = "self-0"; character = mySlots[0] || blankCharacter();
  } else if (playerId === "self-1") {
    activeSlotIndex = 1; character = mySlots[1] || blankCharacter();
  } else if (String(playerId).includes("::")) {
    const [pid, slotStr] = String(playerId).split("::");
    const slotIdx = Number(slotStr) || 0;
    const target = (party || []).find(p => p.id === pid);
    const targetSlots = Array.isArray(target?.metadata?.[SLOTS_NAMESPACE]) ? target.metadata[SLOTS_NAMESPACE] : [target?.metadata?.[NAMESPACE]];
    character = normalizeCharacter(targetSlots[slotIdx]);
    const infoEl = $("#gmViewingInfo"); if (infoEl) infoEl.textContent = `Jogador: ${target?.name || "Desconhecido"} (Ficha ${slotIdx + 1})`;
  } else {
    const target = (party || []).find(p => p.id === playerId);
    character = normalizeCharacter(target?.metadata?.[NAMESPACE]);
    const infoEl = $("#gmViewingInfo"); if (infoEl) infoEl.textContent = `Jogador: ${target?.name || "Desconhecido"}`;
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

  const otherPlayers = isGM ? (party || []).filter(p => p.id !== myPlayerId) : [];
  const specialTabs = new Set(["self", "self-0", "self-1", "players", "gm-notes", "dungeon", "shelter", "consulta", "rolls", "creatures", "city"]);

  if ((previous === "gm-notes" || previous === "dungeon" || previous === "creatures" || previous === "players") && !isGM) {
    viewingPlayerId = "self-0"; activeSlotIndex = 0; character = mySlots[0] || blankCharacter(); render();
  } else if (previous === "city" && !isGM && !cityState.enabled) {
    viewingPlayerId = "self-0"; activeSlotIndex = 0; character = mySlots[0] || blankCharacter(); render();
  } else if (isGM && (previous === "self" || previous === "self-0" || previous === "self-1")) {
    viewingPlayerId = "creatures";
  } else if (!specialTabs.has(previous)) {
    const pid = String(previous).split("::")[0];
    if (!otherPlayers.some(p => p.id === pid)) {
      viewingPlayerId = isGM ? "players" : "self-0";
      if (!isGM) { activeSlotIndex = 0; character = mySlots[0] || blankCharacter(); render(); }
    }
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
          const latestParty = await OBR.party.getPlayers();
          selectPlayerTab(id, latestParty);
          return;
        } catch (e) { console.error(e); }
      }
      selectPlayerTab(id, party);
    });
    return btn;
  };

  // Ordem solicitada:
  // ⛧ Consulta | ☾ Arauto | ⌛︎ Masmorra | 𓆣 Criaturas | ⚂ Rolagens | 🗡 Jogadores (ou fichas do jogador) | 🏠︎ Abrigo | ⛪︎ Cidade
  tabsRoot.append(createTab("consulta", "Consulta", "⛧"));
  if (isGM) {
    tabsRoot.append(createTab("gm-notes", "Arauto", "☾"));
    tabsRoot.append(createTab("dungeon", "Masmorra", "⌛︎"));
    tabsRoot.append(createTab("creatures", "Criaturas", "𓆣"));
  }
  tabsRoot.append(createTab("rolls", "Rolagens", "⚂"));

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
      addSlotBtn.addEventListener("click", () => {
        if (mySlots.length >= MAX_CHARACTER_SLOTS) return;
        mySlots.push(blankCharacter());
        activeSlotIndex = mySlots.length - 1;
        viewingPlayerId = `self-${activeSlotIndex}`;
        character = mySlots[activeSlotIndex];
        saveCharacter(); render(); updateGMPanel(party);
      });
      tabsRoot.append(addSlotBtn);
    }
  }

  tabsRoot.append(createTab("shelter", "Abrigo", "🏠︎"));
  if (isGM || cityState.enabled) {
    tabsRoot.append(createTab("city", "Cidade", "⛪︎"));
  }
}

function renderPlayersList(party) {
  const list = $("#playersList");
  if (!list) return;
  const otherPlayers = (party || []).filter(p => p.id !== myPlayerId);
  if (!otherPlayers.length) {
    list.innerHTML = `<div class="players-empty">Nenhum jogador conectado na sala.</div>`;
    return;
  }
  list.innerHTML = "";
  otherPlayers.forEach(p => {
    const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
      ? p.metadata[SLOTS_NAMESPACE]
      : [p.metadata?.[NAMESPACE]];
    slots.forEach((rawSheet, idx) => {
      const sheet = normalizeCharacter(rawSheet);
      const charName = (sheet.name && sheet.name.trim()) ? sheet.name.trim() : `Desgraçado sem nome`;
      const ownerName = p.name || "Jogador";
      const { excess, armorPenalty } = getLoadMetrics(sheet);
      const fmtExcess = Number.isInteger(excess) ? excess : Number(excess.toFixed(1));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "player-card-btn";

      const pImg = document.createElement("img");
      pImg.className = "player-card-portrait";
      pImg.src = sheet.portrait || DEFAULT_PORTRAIT;
      pImg.alt = charName;
      pImg.onerror = () => { pImg.onerror = null; pImg.src = DEFAULT_PORTRAIT; };

      const info = document.createElement("div");
      info.className = "player-card-info";
      const charEl = document.createElement("div");
      charEl.className = "player-card-char";
      charEl.textContent = charName;
      const ownerEl = document.createElement("div");
      ownerEl.className = "player-card-owner";
      ownerEl.textContent = `Jogador: ${ownerName} • Ficha ${idx + 1}`;
      const statsEl = document.createElement("div");
      statsEl.className = "player-card-stats";
      const addPill = (text, isPenalty = false) => {
        const pill = document.createElement("span");
        pill.className = "player-stat-pill" + (isPenalty ? " penalty" : "");
        pill.textContent = text;
        statsEl.append(pill);
      };
      addPill(`FÍS ${sheet.physical}`);
      addPill(`AGI ${sheet.agility}`);
      addPill(`VON ${sheet.will}`);
      addPill(`Sangue ${sheet.blood}/${sheet.bloodMax}`);
      addPill(`RD ${sheet.armorRd || 0}`);
      addPill(`Corrupção ${sheet.corruption}/36`);
      if (excess > 0) addPill(`Carga -${fmtExcess}`, true);
      if (armorPenalty > 0) addPill(`Arm. Pesada -1 AGI`, true);

      info.append(charEl, ownerEl, statsEl);
      const openEl = document.createElement("span");
      openEl.className = "player-card-open";
      openEl.textContent = "Abrir ficha →";
      btn.append(pImg, info, openEl);
      btn.addEventListener("click", async () => {
        const targetId = `${p.id}::${idx}`;
        if (inOwlbear) {
          try {
            const latestParty = await OBR.party.getPlayers();
            selectPlayerTab(targetId, latestParty);
            return;
          } catch (e) { console.error(e); }
        }
        selectPlayerTab(targetId, party);
      });
      list.append(btn);
    });
  });
}

const deleteSlotBtn = $("#deleteSlotBtn");
if (deleteSlotBtn) {
  deleteSlotBtn.addEventListener("click", () => {
    if (isReadOnly() || mySlots.length <= 1) return;
    const name = (character?.name && character.name.trim()) ? character.name.trim() : `Ficha ${activeSlotIndex + 1}`;
    if (!confirm(`Excluir permanentemente "${name}"?`)) return;
    mySlots.splice(activeSlotIndex, 1);
    activeSlotIndex = 0; viewingPlayerId = "self-0"; character = mySlots[0];
    saveCharacter(); render(); updateGMPanel([]);
  });
}

/* Recuperar todas as fichas do backup local */
const restoreBackupBtn = $("#restoreBackupBtn");
if (restoreBackupBtn) {
  restoreBackupBtn.addEventListener("click", () => {
    if (isReadOnly()) return;
    try {
      const rawSlots = localStorage.getItem("demono-slots-backup");
      const rawSingle = localStorage.getItem("demono-character-backup");
      if (!rawSlots && !rawSingle) {
        alert("Nenhum backup local encontrado.");
        return;
      }
      if (!confirm("Restaurar o último backup local e recuperar suas fichas?")) return;

      if (rawSlots) {
        const parsedSlots = JSON.parse(rawSlots);
        if (Array.isArray(parsedSlots) && parsedSlots.length) {
          mySlots = parsedSlots.slice(0, MAX_CHARACTER_SLOTS).map(normalizeCharacter);
        }
      } else if (rawSingle) {
        mySlots = [normalizeCharacter(JSON.parse(rawSingle))];
      }
      activeSlotIndex = Math.min(activeSlotIndex, mySlots.length - 1);
      viewingPlayerId = `self-${activeSlotIndex}`;
      character = mySlots[activeSlotIndex];
      render();
      saveCharacter();
      updateGMPanel([]);
    } catch (e) {
      alert("Não foi possível restaurar o backup: " + e.message);
    }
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
      if (!confirm("Restaurar o último backup local da sessão do mestre?")) return;
      if (data.gmNotes) { gmFolders = normalizeGmFolders(data.gmNotes); activeGmFolderId = data.gmNotes.activeFolderId || gmFolders[0].id; gmNotes = getActiveGmFolder().notes; await saveGmNotes(); }
      if (data.creatures) { creaturesState = normalizeCreatures(data.creatures); await saveCreatures(); }
      if (typeof data.consulta === "string") { consultaMarkdown = data.consulta; await saveConsulta(consultaMarkdown); }
      if (data.shelter) { shelterState = normalizeShelter(data.shelter); await saveShelter(); }
      if (data.tables) { customTables = normalizeTables(data.tables); populateTablesEditor(); await saveTables(); }
      if (data.city) { cityState = normalizeCity(data.city); await saveCity(); }
      if (data.dungeon) { dungeonState = normalizeDungeon(data.dungeon); await saveDungeon(); }
      if (viewingPlayerId === "gm-notes") renderGmNotes();
      if (viewingPlayerId === "dungeon") renderDungeon();
      if (viewingPlayerId === "creatures") renderCreatures();
      if (viewingPlayerId === "consulta") renderConsulta();
      if (viewingPlayerId === "shelter") renderShelter();
      if (viewingPlayerId === "city") renderCity();
    } catch (e) { alert("Não foi possível restaurar a sessão: " + e.message); }
  });
}

const saveAllPlayersBtn = $("#saveAllPlayersBtn");
if (saveAllPlayersBtn) {
  saveAllPlayersBtn.addEventListener("click", async () => {
    if (!isGM) return;
    let party = [];
    if (inOwlbear) { try { party = await OBR.party.getPlayers(); } catch (e) { console.error(e); } }
    const otherPlayers = (party || []).filter(p => p.id !== myPlayerId);
    if (!otherPlayers.length) { alert("Nenhum jogador conectado na sala."); return; }
    otherPlayers.forEach(p => {
      const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
        ? p.metadata[SLOTS_NAMESPACE]
        : (p.metadata?.[NAMESPACE] ? [p.metadata[NAMESPACE]] : [blankCharacter()]);
      const safePlayerName = sanitizeFilename(p.name || "Jogador");
      slots.forEach((slotData, idx) => {
        const normalized = normalizeCharacter(slotData);
        const safeCharName = sanitizeFilename(normalized.name || `Ficha_${idx + 1}`);
        const blob = new Blob([JSON.stringify({ game: "DEMONO", version: 4, character: normalized }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = `Demono-Personagem-${safePlayerName}-${safeCharName}.json`; a.click();
        URL.revokeObjectURL(url);
      });
    });
  });
}

function generate() {
  if (isReadOnly()) return;
  if (character && (character.name || character.inventory.length) && !confirm("Sortear outro desgraçado vai substituir a ficha atual. Continuar?")) return;
  character = generatedCharacter();
  mySlots[activeSlotIndex] = character;
  render(); saveCharacter(); updateGMPanel([]);
}

async function exportCharacter() {
  if (isGM) {
    const payload = {
      game: "DEMONO", version: 7, type: "gm-archive",
      gmNotes: { folders: gmFolders, activeFolderId: activeGmFolderId },
      dungeon: dungeonState,
      creatures: creaturesState,
      consulta: consultaMarkdown,
      shelter: shelterState,
      tables: customTables,
      city: cityState
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "Demono-Arquivo_Mestre.json"; a.click();
    URL.revokeObjectURL(url);
    return;
  }
  if (!character) return;
  const safeName = sanitizeFilename(character.name || "desgracado");
  const blob = new Blob([JSON.stringify({ game: "DEMONO", version: 3, character }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `Demono-${safeName}.json`; a.click();
  URL.revokeObjectURL(url);
}

function importCharacter(file) {
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(reader.result);
      if (isGM && data?.type === "gm-archive") {
        if (!confirm("Importar o Arquivo do Mestre?")) return;
        gmFolders = normalizeGmFolders(data.gmNotes); activeGmFolderId = gmFolders[0].id; gmNotes = gmFolders[0].notes;
        if (data.dungeon) { dungeonState = normalizeDungeon(data.dungeon); await saveDungeon(); }
        creaturesState = normalizeCreatures(data.creatures);
        if (typeof data.consulta === "string") { consultaMarkdown = data.consulta; await saveConsulta(consultaMarkdown); }
        if (data.shelter) { shelterState = normalizeShelter(data.shelter); await saveShelter(); }
        if (data.tables) { customTables = normalizeTables(data.tables); populateTablesEditor(); await saveTables(); }
        if (data.city) { cityState = normalizeCity(data.city); await saveCity(); }
        await saveGmNotes(); await saveCreatures();
        if (viewingPlayerId === "gm-notes") renderGmNotes();
        if (viewingPlayerId === "dungeon") renderDungeon();
        if (viewingPlayerId === "creatures") renderCreatures();
        if (viewingPlayerId === "consulta") renderConsulta();
        if (viewingPlayerId === "shelter") renderShelter();
        if (viewingPlayerId === "city") renderCity();
        return;
      }
      if (isReadOnly()) return;
      const c = data.character || data;
      if (!c || typeof c !== "object") throw new Error("Formato inválido");
      if (!confirm("Importar esta ficha e substituir o personagem atual?")) return;
      character = normalizeCharacter(c); mySlots[activeSlotIndex] = character;
      render(); saveCharacter(); updateGMPanel([]);
    } catch (e) { alert("Não consegui importar: " + e.message); }
  };
  reader.readAsText(file);
}

$$("[data-field]").forEach(el => {
  el.addEventListener("input", () => {
    updateField(el.dataset.field, el.type === "number" ? Number(el.value) : el.value);
  });
});

$("#generate").addEventListener("click", generate);
const rollTraumaBtn = $("#rollTraumaBtn"); if (rollTraumaBtn) rollTraumaBtn.addEventListener("click", rollRandomTrauma);
$("#export").addEventListener("click", exportCharacter);
$("#import").addEventListener("click", () => { if (!isGM && isReadOnly()) return; $("#fileInput").click(); });
$("#fileInput").addEventListener("change", e => { if (e.target.files[0]) importCharacter(e.target.files[0]); e.target.value = ""; });
$("#addItem").addEventListener("click", () => {
  if (isReadOnly()) return;
  character.inventory.push({ name: "", load: "" });
  renderInventory(); updateLoadSummary(); scheduleSave();
});

// ===== Aba Masmorra =====
function normalizeDungeon(raw) {
  if (!raw || typeof raw !== "object") {
    return { turn: 0, torch: 6, marchCols: 1, marchOrder: Array(6).fill(""), notes: "" };
  }
  const order = Array.isArray(raw.marchOrder) ? raw.marchOrder.slice(0, 6) : Array(6).fill("");
  while (order.length < 6) order.push("");
  return {
    turn: Math.max(0, Number(raw.turn) || 0),
    torch: Math.max(0, Number(raw.torch) || 0),
    marchCols: Number(raw.marchCols) === 2 ? 2 : 1,
    marchOrder: order,
    notes: typeof raw.notes === "string" ? raw.notes : ""
  };
}
function scheduleSaveDungeon() { clearTimeout(dungeonSaveTimer); dungeonSaveTimer = setTimeout(saveDungeon, 250); }
async function saveDungeon() {
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-dungeon", JSON.stringify(dungeonState));
    if (inOwlbear && OBR.player?.setMetadata) {
      await OBR.player.setMetadata({ [DUNGEON_NAMESPACE]: dungeonState });
    }
  } catch (e) { console.error(e); }
}
async function loadDungeon() {
  try {
    let raw = null;
    if (inOwlbear && OBR.player?.getMetadata) {
      const meta = await OBR.player.getMetadata();
      raw = meta?.[DUNGEON_NAMESPACE];
    } else {
      const s = localStorage.getItem("demono-dungeon");
      raw = s ? JSON.parse(s) : null;
    }
    dungeonState = normalizeDungeon(raw);
  } catch (e) { console.error(e); dungeonState = normalizeDungeon(null); }
}
function formatDungeonTime(turns) {
  const totalMin = turns * 10;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${totalMin} min (${h}h ${String(m).padStart(2, "0")}min)`;
}
function renderDungeon() {
  const tVal = $("#dungeonTurnValue"); if (tVal) tVal.textContent = String(dungeonState.turn);
  const mLabel = $("#dungeonMinutesLabel"); if (mLabel) mLabel.textContent = formatDungeonTime(dungeonState.turn);
  const trVal = $("#dungeonTorchValue"); if (trVal) trVal.textContent = String(dungeonState.torch);
  const notesEl = $("#dungeonNotesInput"); if (notesEl && document.activeElement !== notesEl) notesEl.value = dungeonState.notes;

  const b1 = $("#marchLayout1Btn"), b2 = $("#marchLayout2Btn");
  if (b1) b1.classList.toggle("active", dungeonState.marchCols === 1);
  if (b2) b2.classList.toggle("active", dungeonState.marchCols === 2);

  const grid = $("#dungeonMarchGrid");
  if (!grid) return;
  grid.classList.toggle("two-cols", dungeonState.marchCols === 2);
  grid.innerHTML = "";
  dungeonState.marchOrder.forEach((val, idx) => {
    const slot = document.createElement("div");
    slot.className = "march-slot";
    const num = document.createElement("span");
    num.textContent = `${idx + 1}.`;
    const inp = document.createElement("input");
    inp.type = "text";
    inp.placeholder = `Posição ${idx + 1}`;
    inp.value = val;
    inp.addEventListener("input", () => {
      dungeonState.marchOrder[idx] = inp.value;
      scheduleSaveDungeon();
    });
    slot.append(num, inp);
    grid.append(slot);
  });
}

const dTurnPlus = $("#dungeonTurnPlus"), dTurnMinus = $("#dungeonTurnMinus");
if (dTurnPlus) dTurnPlus.addEventListener("click", () => { dungeonState.turn++; renderDungeon(); scheduleSaveDungeon(); });
if (dTurnMinus) dTurnMinus.addEventListener("click", () => { dungeonState.turn = Math.max(0, dungeonState.turn - 1); renderDungeon(); scheduleSaveDungeon(); });

const dTorchPlus = $("#dungeonTorchPlus"), dTorchMinus = $("#dungeonTorchMinus");
if (dTorchPlus) dTorchPlus.addEventListener("click", () => { dungeonState.torch++; renderDungeon(); scheduleSaveDungeon(); });
if (dTorchMinus) dTorchMinus.addEventListener("click", () => { dungeonState.torch = Math.max(0, dungeonState.torch - 1); renderDungeon(); scheduleSaveDungeon(); });

const resetDungeonBtn = $("#resetDungeonBtn");
if (resetDungeonBtn) resetDungeonBtn.addEventListener("click", () => {
  if (!confirm("Zerar turno e tocha da masmorra?")) return;
  dungeonState.turn = 0; dungeonState.torch = 6;
  renderDungeon(); scheduleSaveDungeon();
});

const marchLayout1Btn = $("#marchLayout1Btn"), marchLayout2Btn = $("#marchLayout2Btn");
if (marchLayout1Btn) marchLayout1Btn.addEventListener("click", () => { dungeonState.marchCols = 1; renderDungeon(); scheduleSaveDungeon(); });
if (marchLayout2Btn) marchLayout2Btn.addEventListener("click", () => { dungeonState.marchCols = 2; renderDungeon(); scheduleSaveDungeon(); });

const dungeonNotesInput = $("#dungeonNotesInput");
if (dungeonNotesInput) dungeonNotesInput.addEventListener("input", () => { dungeonState.notes = dungeonNotesInput.value; scheduleSaveDungeon(); });

const dungeonEncounterRollBtn = $("#dungeonEncounterRollBtn");
if (dungeonEncounterRollBtn) dungeonEncounterRollBtn.addEventListener("click", () => {
  const rolled = die(6);
  const resEl = $("#dungeonEncounterResult");
  if (resEl) resEl.textContent = rolled === 1 ? `Resultado: ${rolled} — ENCONTRO!` : `Resultado: ${rolled} — Nada acontece.`;
  showDiceOverlay({
    label: "Masmorra — Teste de encontro (Oculto)",
    sides: 6,
    finalDie: rolled,
    detail: rolled === 1 ? "1d6 = 1 (ENCONTRO!)" : `1d6 = ${rolled} (Caminho livre)`,
    isDamage: rolled === 1
  });
});

// ===== Aba Cidade (sincronização corrigida com timestamp) =====
function normalizeCity(raw) {
  if (!raw || typeof raw !== "object") {
    return { updatedAt: 0, enabled: true, catalog: [...DEFAULT_CITY_CATALOG], shops: createDefaultShops() };
  }
  const catalog = Array.isArray(raw.catalog) && raw.catalog.length
    ? raw.catalog.map(s => String(s || "").trim()).filter(Boolean)
    : [...DEFAULT_CITY_CATALOG];
  const shops = Array.isArray(raw.shops)
    ? raw.shops.map(s => ({
        id: s?.id || String(Date.now() + Math.random()),
        name: typeof s?.name === "string" && s.name.trim() ? s.name.trim() : "Comércio",
        desc: typeof s?.desc === "string" ? s.desc : "",
        category: typeof s?.category === "string" ? s.category : "",
        visible: Boolean(s?.visible),
        items: Array.isArray(s?.items)
          ? s.items.map(it => ({
              id: it?.id || String(Date.now() + Math.random()),
              name: typeof it?.name === "string" ? it.name : "",
              price: Math.max(0, Number(it?.price) || 0),
              load: typeof it?.load === "string" ? it.load : (it?.load ?? ""),
              type: it?.type === "servico" ? "servico" : "item"
            }))
          : []
      }))
    : createDefaultShops();
  return {
    updatedAt: Number(raw.updatedAt) || 0,
    enabled: raw.enabled === true,
    catalog,
    shops
  };
}

function scheduleSaveCity() {
  clearTimeout(citySaveTimer);
  citySaveTimer = setTimeout(saveCity, 200);
}

async function saveCity() {
  try {
    cityState.updatedAt = Date.now();
    saveGmSessionBackup();
    localStorage.setItem("demono-city", JSON.stringify(cityState));
    if (inOwlbear && OBR.room?.setMetadata) {
      await OBR.room.setMetadata({ [CITY_NAMESPACE]: JSON.parse(JSON.stringify(cityState)) });
    }
  } catch (e) { console.error(e); }
}

async function loadCity() {
  try {
    let raw = null;
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[CITY_NAMESPACE];
    } else {
      const s = localStorage.getItem("demono-city");
      raw = s ? JSON.parse(s) : null;
    }
    cityState = normalizeCity(raw);
  } catch (e) {
    console.error(e);
    cityState = normalizeCity(null);
  }
}

function getCityCartDetails() {
  const entries = [];
  let total = 0, count = 0;
  cityState.shops.forEach(shop => {
    shop.items.forEach(item => {
      const qty = Number(cityCart[item.id]) || 0;
      if (qty > 0) { entries.push({ shopName: shop.name, item, qty }); total += item.price * qty; count += qty; }
    });
  });
  return { entries, total, count };
}

function updateCityCartBar() {
  const bar = $("#cityCartBar");
  const goldBadge = $("#cityPlayerGold");
  if (goldBadge) {
    goldBadge.hidden = isGM;
    if (!isGM) {
      const activeChar = mySlots[activeSlotIndex] || character;
      goldBadge.textContent = `Ouro: ${Number(activeChar?.wealth) || 0}`;
    }
  }
  if (!bar) return;
  if (isGM) { bar.hidden = true; return; }
  const { total, count } = getCityCartDetails();
  bar.hidden = count === 0;
  const countEl = $("#cityCartCount"); if (countEl) countEl.textContent = `${count} selecionado(s)`;
  const totalEl = $("#cityCartTotal"); if (totalEl) totalEl.textContent = `Total: ${total} ouro`;
}

function rollRandomShopItems(shop, qty) {
  const parsed = cityState.catalog.map(parseCityCatalogLine).filter(Boolean);
  if (!parsed.length) return;
  const cat = String(shop.category || "").trim().toLowerCase();
  let pool = cat ? parsed.filter(i => i.category.toLowerCase() === cat) : parsed;
  if (!pool.length) pool = parsed;
  const shuffled = [...pool].sort(() => (die(1000) - 500));
  shop.items = shuffled.slice(0, Math.max(1, Math.min(qty, shuffled.length))).map(p => ({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    name: p.name, price: p.price, load: p.load, type: p.type
  }));
}

function renderCity() {
  const gmControls = $("#cityGmControls");
  const catalogPanel = $("#cityCatalogPanel");
  const toggleVisible = $("#cityVisibleToggle");
  const catalogInput = $("#cityCatalogInput");
  const list = $("#cityShopsList");
  if (!list) return;

  if (gmControls) gmControls.hidden = !isGM;
  if (!isGM && catalogPanel) catalogPanel.hidden = true;
  if (toggleVisible) toggleVisible.checked = Boolean(cityState.enabled);
  if (catalogInput && document.activeElement !== catalogInput) catalogInput.value = cityState.catalog.join("\n");

  const shopsToShow = isGM ? cityState.shops : cityState.shops.filter(s => s.visible === true);
  list.innerHTML = "";

  if (!shopsToShow.length) {
    list.innerHTML = `<div class="city-empty">${isGM ? 'Nenhum comércio cadastrado.' : 'Nenhum comércio aberto no momento.'}</div>`;
    updateCityCartBar();
    return;
  }

  shopsToShow.forEach(shop => {
    const card = document.createElement("div");
    card.className = "city-shop-card" + (!shop.visible ? " hidden-shop" : "");
    const header = document.createElement("div");
    header.className = "city-shop-header";
    const heading = document.createElement("div");
    heading.className = "city-shop-heading";
    const nameEl = document.createElement("div"); nameEl.className = "city-shop-name";
    nameEl.textContent = shop.name + (!shop.visible && isGM ? " (Oculto)" : "");
    const descEl = document.createElement("div"); descEl.className = "city-shop-desc";
    descEl.textContent = shop.desc || (shop.category ? `Categoria: ${shop.category}` : "");
    heading.append(nameEl, descEl); header.append(heading);

    if (isGM) {
      const actions = document.createElement("div");
      actions.className = "city-shop-gm-actions";
      const visLabel = document.createElement("label"); visLabel.className = "creatures-visibility-toggle";
      const visChk = document.createElement("input"); visChk.type = "checkbox"; visChk.checked = shop.visible === true;
      visChk.addEventListener("change", () => { shop.visible = visChk.checked; renderCity(); saveCity(); });
      const visSpan = document.createElement("span"); visSpan.textContent = "Visível";
      visLabel.append(visChk, visSpan);

      const qtyInput = document.createElement("input"); qtyInput.type = "number"; qtyInput.min = "1"; qtyInput.max = "20"; qtyInput.value = "3"; qtyInput.className = "city-qty-input";
      const rollBtn = document.createElement("button"); rollBtn.type = "button"; rollBtn.className = "small-button"; rollBtn.textContent = "Sortear";
      rollBtn.addEventListener("click", () => { rollRandomShopItems(shop, Math.max(1, Number(qtyInput.value) || 3)); renderCity(); saveCity(); });
      const editBtn = document.createElement("button"); editBtn.type = "button"; editBtn.className = "small-button"; editBtn.textContent = "Editar";
      editBtn.addEventListener("click", () => {
        const newName = prompt("Nome do comércio:", shop.name); if (!newName || !newName.trim()) return;
        const newDesc = prompt("Descrição curta:", shop.desc || "") ?? shop.desc;
        const newCat = prompt("Categoria no catálogo:", shop.category || "") ?? shop.category;
        shop.name = newName.trim(); shop.desc = newDesc.trim(); shop.category = newCat.trim();
        renderCity(); saveCity();
      });
      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "creature-remove-btn"; delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        if (!confirm(`Remover "${shop.name}"?`)) return;
        cityState.shops = cityState.shops.filter(s => s.id !== shop.id);
        renderCity(); saveCity();
      });
      actions.append(visLabel, qtyInput, rollBtn, editBtn, delBtn);
      header.append(actions);
    }

    const itemsList = document.createElement("div"); itemsList.className = "city-items-list";
    if (!shop.items.length) {
      const empty = document.createElement("div"); empty.className = "city-item-meta"; empty.textContent = "Nenhum item disponível.";
      itemsList.append(empty);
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
          const qtySpan = document.createElement("span"); qtySpan.className = "city-cart-qty"; qtySpan.textContent = String(Number(cityCart[item.id]) || 0);
          const plus = document.createElement("button"); plus.type = "button"; plus.className = "city-cart-btn"; plus.textContent = "+";
          minus.addEventListener("click", () => { const c = Number(cityCart[item.id]) || 0; if (c <= 1) delete cityCart[item.id]; else cityCart[item.id] = c - 1; qtySpan.textContent = String(Number(cityCart[item.id]) || 0); updateCityCartBar(); });
          plus.addEventListener("click", () => { cityCart[item.id] = (Number(cityCart[item.id]) || 0) + 1; qtySpan.textContent = String(cityCart[item.id]); updateCityCartBar(); });
          controls.append(minus, qtySpan, plus);
        } else {
          const rmItem = document.createElement("button"); rmItem.type = "button"; rmItem.className = "remove"; rmItem.textContent = "×";
          rmItem.addEventListener("click", () => { shop.items = shop.items.filter(x => x.id !== item.id); renderCity(); saveCity(); });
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
        shop.items.push({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name, price: Math.max(0, Number(inPrice.value) || 0), load: inLoad.value.trim(), type: inType.value === "servico" ? "servico" : "item" });
        renderCity(); saveCity();
      });
      addRow.append(inName, inPrice, inLoad, inType, addBtn); card.append(addRow);
    }
    list.append(card);
  });
  updateCityCartBar();
}

const cityVisibleToggle = $("#cityVisibleToggle");
if (cityVisibleToggle) cityVisibleToggle.addEventListener("change", () => { if (!isGM) return; cityState.enabled = cityVisibleToggle.checked; saveCity(); });
const toggleCityCatalogBtn = $("#toggleCityCatalogBtn"), cityCatalogPanel = $("#cityCatalogPanel");
if (toggleCityCatalogBtn && cityCatalogPanel) toggleCityCatalogBtn.addEventListener("click", () => { if (!isGM) return; cityCatalogPanel.hidden = !cityCatalogPanel.hidden; });
const saveCityCatalogBtn = $("#saveCityCatalogBtn");
if (saveCityCatalogBtn) saveCityCatalogBtn.addEventListener("click", async () => { if (!isGM) return; const inp = $("#cityCatalogInput"); const lines = (inp ? inp.value : "").split(/\r?\n/).map(s => s.trim()).filter(Boolean); cityState.catalog = lines.length ? lines : [...DEFAULT_CITY_CATALOG]; await saveCity(); if (cityCatalogPanel) cityCatalogPanel.hidden = true; });
const resetCityCatalogBtn = $("#resetCityCatalogBtn");
if (resetCityCatalogBtn) resetCityCatalogBtn.addEventListener("click", async () => { if (!isGM || !confirm("Restaurar catálogo padrão?")) return; cityState.catalog = [...DEFAULT_CITY_CATALOG]; const inp = $("#cityCatalogInput"); if (inp) inp.value = cityState.catalog.join("\n"); await saveCity(); });
const addShopBtn = $("#addShopBtn");
if (addShopBtn) addShopBtn.addEventListener("click", () => {
  if (!isGM) return;
  const name = prompt("Nome do novo comércio:", "Novo Comércio"); if (!name || !name.trim()) return;
  const desc = prompt("Descrição curta:", "") || "";
  const category = prompt("Categoria no catálogo:", name.trim()) || "";
  cityState.shops.push({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name: name.trim(), desc: desc.trim(), category: category.trim(), visible: false, items: [] });
  renderCity(); saveCity();
});
const cityCartClearBtn = $("#cityCartClearBtn");
if (cityCartClearBtn) cityCartClearBtn.addEventListener("click", () => { cityCart = {}; renderCity(); });
const cityCartBuyBtn = $("#cityCartBuyBtn");
if (cityCartBuyBtn) cityCartBuyBtn.addEventListener("click", async () => {
  if (isGM) return;
  const targetChar = mySlots[activeSlotIndex] || character; if (!targetChar) return;
  const { entries, total, count } = getCityCartDetails(); if (count === 0) return;
  const currentGold = Number(targetChar.wealth) || 0;
  if (currentGold < total) { alert(`Ouro insuficiente! Total: ${total} • Seu ouro: ${currentGold}.`); return; }
  if (!confirm(`Confirmar compra por ${total} ouro?`)) return;
  targetChar.wealth = currentGold - total;
  const boughtSummary = [];
  entries.forEach(({ item, qty }) => {
    if (item.type === "item") { for (let i = 0; i < qty; i++) targetChar.inventory.push({ name: item.name, load: item.load ?? "" }); }
    boughtSummary.push(`${qty}x ${item.name}`);
  });
  cityCart = {}; mySlots[activeSlotIndex] = targetChar; character = targetChar;
  await saveCharacter();
  await recordRoll({ kind: "Compra na Cidade", formula: `${boughtSummary.join(", ")} (-${total} ouro)`, total: `-${total}`, isDamage: false });
  renderCity(); updateLoadSummary();
});

// ===== Notas Arauto e Abrigo =====
function escapeHtmlBasic(str) { return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function formatNoteInitialContent(note) { return (typeof note.html === "string" && note.html.trim()) ? note.html : escapeHtmlBasic(note.text || "").replace(/\r?\n/g, "<br>"); }
function createGmNote() { return { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), text: "", html: "", width: "100%", height: "180px" }; }
function normalizeNoteItem(n) { return { id: n?.id || String(Date.now() + Math.random()), text: n?.text || "", html: n?.html || "", width: n?.width || "100%", height: n?.height || "180px" }; }
function buildNoteCard({ note, listRef, onRemove, onReorder, onSave, placeholder, boardSelector }) {
  const card = document.createElement("div"); card.className = "gm-note-card"; card.dataset.noteId = note.id;
  if (note.width) card.style.width = note.width; if (note.height) card.style.height = note.height;
  const header = document.createElement("div"); header.className = "gm-note-header";
  const dragHandle = document.createElement("span"); dragHandle.className = "gm-note-drag"; dragHandle.textContent = "⋮⋮";
  const tools = document.createElement("div"); tools.className = "gm-note-tools";
  const editor = document.createElement("div"); editor.className = "gm-note-editor"; editor.contentEditable = "true"; editor.dataset.placeholder = placeholder; editor.innerHTML = formatNoteInitialContent(note);
  const execFormat = (cmd, val = null) => { editor.focus(); document.execCommand(cmd, false, val); note.html = editor.innerHTML; note.text = editor.innerText; onSave(); };
  [["T", () => execFormat("formatBlock", String(document.queryCommandValue("formatBlock")).toLowerCase().includes("h3") ? "P" : "H3")], ["B", () => execFormat("bold")], ["I", () => execFormat("italic")]].forEach(([lbl, fn]) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "gm-note-tool-btn"; b.textContent = lbl; b.addEventListener("mousedown", e => { e.preventDefault(); fn(); }); tools.append(b);
  });
  const removeBtn = document.createElement("button"); removeBtn.type = "button"; removeBtn.className = "gm-note-remove"; removeBtn.textContent = "×"; removeBtn.addEventListener("click", onRemove);
  header.append(dragHandle, tools, removeBtn);
  editor.addEventListener("input", () => { note.html = editor.innerHTML; note.text = editor.innerText; onSave(); });
  card.append(header, editor); return card;
}
function createGmFolder(name) { return { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name: name || "Nova pasta", notes: [createGmNote()] }; }
function normalizeGmFolders(raw) {
  if (raw && Array.isArray(raw.folders) && raw.folders.length) return raw.folders.map(f => ({ id: f?.id || String(Date.now() + Math.random()), name: f?.name || "Pasta", notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()] }));
  return [{ id: "default", name: "Geral", notes: [createGmNote()] }];
}
function getActiveGmFolder() { if (!gmFolders.length) gmFolders = [{ id: "default", name: "Geral", notes: [createGmNote()] }]; let f = gmFolders.find(x => x.id === activeGmFolderId); if (!f) { f = gmFolders[0]; activeGmFolderId = f.id; } return f; }
function scheduleSaveGmNotes() { clearTimeout(gmNotesSaveTimer); gmNotesSaveTimer = setTimeout(saveGmNotes, 250); }
async function saveGmNotes() { try { saveGmSessionBackup(); const payload = { folders: gmFolders, activeFolderId: activeGmFolderId }; if (inOwlbear) await OBR.player.setMetadata({ [GM_NOTES_NAMESPACE]: payload }); else localStorage.setItem("demono-gm-notes", JSON.stringify(payload)); } catch (e) { console.error(e); } }
async function loadGmNotes() { try { let raw = null; if (inOwlbear) { const meta = await OBR.player.getMetadata(); raw = meta?.[GM_NOTES_NAMESPACE]; } else { const s = localStorage.getItem("demono-gm-notes"); raw = s ? JSON.parse(s) : null; } gmFolders = normalizeGmFolders(raw); activeGmFolderId = raw?.activeFolderId || gmFolders[0].id; gmNotes = getActiveGmFolder().notes; } catch { gmFolders = [{ id: "default", name: "Geral", notes: [createGmNote()] }]; activeGmFolderId = "default"; gmNotes = gmFolders[0].notes; } }
function renderGmFoldersBar() {
  const root = $("#gmFoldersList"); if (!root) return; root.innerHTML = "";
  const active = getActiveGmFolder();
  gmFolders.forEach(folder => {
    const tab = document.createElement("div"); tab.className = "gm-folder-tab" + (folder.id === active.id ? " active" : "");
    tab.textContent = folder.name;
    tab.addEventListener("click", () => { activeGmFolderId = folder.id; gmNotes = getActiveGmFolder().notes; renderGmNotes(); scheduleSaveGmNotes(); });
    root.append(tab);
  });
}
function renderGmNotes() {
  const board = $("#gmNotesBoard"); if (!board) return; gmNotes = getActiveGmFolder().notes; renderGmFoldersBar(); board.innerHTML = "";
  gmNotes.forEach(note => board.append(buildNoteCard({ note, listRef: gmNotes, placeholder: "notas do arauto...", boardSelector: "#gmNotesBoard", onSave: scheduleSaveGmNotes, onRemove: () => { const f = getActiveGmFolder(); f.notes = f.notes.filter(n => n.id !== note.id); if (!f.notes.length) f.notes.push(createGmNote()); renderGmNotes(); scheduleSaveGmNotes(); }, onReorder: { getDragged: () => draggedNoteId, setDragged: id => { draggedNoteId = id; }, rerender: renderGmNotes } })));
}
const addGmFolderBtn = $("#addGmFolder"); if (addGmFolderBtn) addGmFolderBtn.addEventListener("click", () => { const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return; const f = createGmFolder(n.trim()); gmFolders.push(f); activeGmFolderId = f.id; renderGmNotes(); scheduleSaveGmNotes(); });
const addGmNoteBtn = $("#addGmNote"); if (addGmNoteBtn) addGmNoteBtn.addEventListener("click", () => { getActiveGmFolder().notes.push(createGmNote()); renderGmNotes(); scheduleSaveGmNotes(); });

const toggleTablesEditorBtn = $("#toggleTablesEditorBtn"), gmTablesPanel = $("#gmTablesPanel");
if (toggleTablesEditorBtn && gmTablesPanel) toggleTablesEditorBtn.addEventListener("click", () => { gmTablesPanel.hidden = !gmTablesPanel.hidden; if (!gmTablesPanel.hidden) populateTablesEditor(); });
const saveTablesBtn = $("#saveTablesBtn");
if (saveTablesBtn) saveTablesBtn.addEventListener("click", async () => {
  const split = (id, fb) => { const l = ($(id)?.value || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean); return l.length ? l : [...fb]; };
  customTables = { weapons: split("#tableWeaponsInput", DEFAULT_WEAPONS), armors: split("#tableArmorsInput", DEFAULT_ARMORS), equipment: split("#tableEquipmentInput", DEFAULT_EQUIPMENT), traumas: split("#tableTraumasInput", DEFAULT_TRAUMAS) };
  await saveTables(); if (gmTablesPanel) gmTablesPanel.hidden = true;
});
const resetTablesBtn = $("#resetTablesBtn");
if (resetTablesBtn) resetTablesBtn.addEventListener("click", async () => { if (!confirm("Restaurar listas padrão?")) return; customTables = normalizeTables(null); populateTablesEditor(); await saveTables(); });

function normalizeShelter(raw) {
  const chest = Array.isArray(raw?.chest) ? raw.chest.map(i => ({ name: i?.name ?? "", load: i?.load ?? "" })) : [];
  const chestGold = Number(raw?.chestGold) || 0;
  const folders = Array.isArray(raw?.folders) ? raw.folders.map(f => ({ id: f?.id || String(Date.now() + Math.random()), name: f?.name || "Nota", notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()] })) : [];
  return { chest, chestGold, folders, activeFolderId: raw?.activeFolderId === "chest" || folders.some(f => f.id === raw?.activeFolderId) ? raw.activeFolderId : "chest" };
}
function scheduleSaveShelter() { clearTimeout(shelterSaveTimer); shelterSaveTimer = setTimeout(saveShelter, 250); }
async function saveShelter() { try { saveGmSessionBackup(); if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [SHELTER_NAMESPACE]: shelterState }); else localStorage.setItem("demono-shelter", JSON.stringify(shelterState)); } catch (e) { console.error(e); } }
async function loadShelter() { try { let raw = null; if (inOwlbear && OBR.room?.getMetadata) { const meta = await OBR.room.getMetadata(); raw = meta?.[SHELTER_NAMESPACE]; } else { const s = localStorage.getItem("demono-shelter"); raw = s ? JSON.parse(s) : null; } shelterState = normalizeShelter(raw); } catch { shelterState = normalizeShelter(null); } }
function renderShelterChest() {
  const goldInput = $("#chestGoldInput"); if (goldInput) goldInput.value = shelterState.chestGold ?? 0;
  const root = $("#chestInventory"); if (!root) return; root.innerHTML = "";
  shelterState.chest.forEach((item, i) => {
    const row = document.createElement("div"); row.className = "chest-item-row";
    const num = document.createElement("span"); num.className = "item-number"; num.textContent = String(i + 1).padStart(2, "0");
    const name = document.createElement("input"); name.value = item.name ?? ""; name.placeholder = "Item no baú";
    name.addEventListener("input", () => { shelterState.chest[i].name = name.value; scheduleSaveShelter(); });
    const load = document.createElement("input"); load.value = item.load ?? ""; load.placeholder = "Carga"; load.className = "chest-item-load";
    load.addEventListener("input", () => { shelterState.chest[i].load = load.value; scheduleSaveShelter(); });
    row.append(num, name, load);
    if (!isGM) {
      let targetSelect = null;
      if (mySlots.length > 1) {
        targetSelect = document.createElement("select"); targetSelect.className = "chest-target-select";
        mySlots.forEach((slot, idx) => { const opt = document.createElement("option"); opt.value = String(idx); opt.textContent = slot?.name?.trim() || `Ficha ${idx + 1}`; if (idx === activeSlotIndex) opt.selected = true; targetSelect.append(opt); });
        row.append(targetSelect);
      }
      const toBagBtn = document.createElement("button"); toBagBtn.type = "button"; toBagBtn.className = "move-item-btn"; toBagBtn.textContent = "← Mochila";
      toBagBtn.addEventListener("click", async () => {
        const chosenIdx = targetSelect ? Number(targetSelect.value) : activeSlotIndex;
        const targetChar = mySlots[chosenIdx]; if (!targetChar) return;
        const [moved] = shelterState.chest.splice(i, 1);
        targetChar.inventory.push({ name: moved?.name ?? "", load: moved?.load ?? "" });
        mySlots[chosenIdx] = targetChar; if (chosenIdx === activeSlotIndex) character = targetChar;
        renderShelterChest(); await saveShelter(); await saveCharacter();
      });
      row.append(toBagBtn);
    }
    const rm = document.createElement("button"); rm.type = "button"; rm.className = "remove"; rm.textContent = "×";
    rm.addEventListener("click", () => { shelterState.chest.splice(i, 1); renderShelterChest(); scheduleSaveShelter(); });
    row.append(rm); root.append(row);
  });
}
const chestGoldInput = $("#chestGoldInput"); if (chestGoldInput) chestGoldInput.addEventListener("input", () => { shelterState.chestGold = Math.max(0, Number(chestGoldInput.value) || 0); scheduleSaveShelter(); });
function renderShelterFoldersBar() {
  const root = $("#shelterFoldersList"); if (!root) return; root.innerHTML = "";
  const ct = document.createElement("div"); ct.className = "gm-folder-tab" + (shelterState.activeFolderId === "chest" ? " active" : ""); ct.textContent = "Baú"; ct.addEventListener("click", () => { shelterState.activeFolderId = "chest"; renderShelter(); }); root.append(ct);
  shelterState.folders.forEach(f => { const t = document.createElement("div"); t.className = "gm-folder-tab" + (shelterState.activeFolderId === f.id ? " active" : ""); t.textContent = f.name; t.addEventListener("click", () => { shelterState.activeFolderId = f.id; renderShelter(); }); root.append(t); });
}
function renderShelterNotes() {
  const board = $("#shelterNotesBoard"); if (!board) return; const folder = shelterState.folders.find(f => f.id === shelterState.activeFolderId); if (!folder) return; board.innerHTML = "";
  folder.notes.forEach(note => board.append(buildNoteCard({ note, listRef: folder.notes, placeholder: "notas do abrigo...", boardSelector: "#shelterNotesBoard", onSave: scheduleSaveShelter, onRemove: () => { folder.notes = folder.notes.filter(n => n.id !== note.id); if (!folder.notes.length) folder.notes.push(createGmNote()); renderShelterNotes(); scheduleSaveShelter(); }, onReorder: { getDragged: () => draggedShelterNoteId, setDragged: id => { draggedShelterNoteId = id; }, rerender: renderShelterNotes } })));
}
function renderShelter() { renderShelterFoldersBar(); const isChest = shelterState.activeFolderId === "chest"; $("#shelterChestPanel").hidden = !isChest; $("#shelterNotesPanel").hidden = isChest; if (isChest) renderShelterChest(); else renderShelterNotes(); }
const addChestItemBtn = $("#addChestItem"); if (addChestItemBtn) addChestItemBtn.addEventListener("click", () => { shelterState.chest.push({ name: "", load: "" }); renderShelterChest(); scheduleSaveShelter(); });
const addShelterFolderBtn = $("#addShelterFolder"); if (addShelterFolderBtn) addShelterFolderBtn.addEventListener("click", () => { const n = prompt("Nome da nova pasta:", "Nova pasta"); if (!n || !n.trim()) return; const f = createGmFolder(n.trim()); shelterState.folders.push(f); shelterState.activeFolderId = f.id; renderShelter(); scheduleSaveShelter(); });
const addShelterNoteBtn = $("#addShelterNote"); if (addShelterNoteBtn) addShelterNoteBtn.addEventListener("click", () => { const f = shelterState.folders.find(x => x.id === shelterState.activeFolderId); if (!f) return; f.notes.push(createGmNote()); renderShelterNotes(); scheduleSaveShelter(); });

// ===== Consulta =====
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
    if (raw.startsWith("# ") || raw.startsWith("## ")) html += `<h2>${formatInlineMd(raw.replace(/^#+\s+/, ""))}</h2>`;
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
  renderEl.querySelectorAll("table").forEach(t => { let any = false; t.querySelectorAll("tbody tr").forEach(tr => { const m = tr.textContent.toLowerCase().includes(q); tr.hidden = !m; if (m) any = true; }); t.hidden = !any; });
  renderEl.querySelectorAll("h2").forEach(h => { h.hidden = !h.textContent.toLowerCase().includes(q); });
}
async function loadConsulta() { try { if (inOwlbear && OBR.room?.getMetadata) { const meta = await OBR.room.getMetadata(); if (typeof meta?.[CONSULTA_NAMESPACE] === "string") consultaMarkdown = meta[CONSULTA_NAMESPACE]; } else { const b = localStorage.getItem("demono-consulta"); if (b) consultaMarkdown = b; } } catch (e) { console.error(e); } }
async function saveConsulta(text) { consultaMarkdown = text; try { saveGmSessionBackup(); localStorage.setItem("demono-consulta", consultaMarkdown); if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [CONSULTA_NAMESPACE]: consultaMarkdown }); } catch (e) { console.error(e); } }
function renderConsulta() {
  const r = $("#consultaRender"), ed = $("#consultaEditor"), gm = $("#consultaGmControls"), ro = $("#consultaReadonlyBadge"), sb = $("#consultaSearchBar");
  const eBtn = $("#consultaToggleEdit"), sBtn = $("#consultaSaveBtn"), cBtn = $("#consultaCancelBtn");
  if (!r || !ed) return;
  if (gm) gm.hidden = !isGM; if (ro) ro.hidden = isGM;
  if (consultaEditing && isGM) { r.hidden = true; ed.hidden = false; ed.value = consultaMarkdown; if (sb) sb.hidden = true; eBtn.hidden = true; sBtn.hidden = false; cBtn.hidden = false; }
  else { consultaEditing = false; r.hidden = false; ed.hidden = true; if (sb) sb.hidden = false; r.innerHTML = renderMarkdownLite(consultaMarkdown); applyConsultaFilter(); eBtn.hidden = !isGM; sBtn.hidden = true; cBtn.hidden = true; }
}
const csi = $("#consultaSearchInput"); if (csi) csi.addEventListener("input", () => { consultaSearchTerm = csi.value; applyConsultaFilter(); });
const ceb = $("#consultaToggleEdit"); if (ceb) ceb.addEventListener("click", () => { consultaEditing = true; renderConsulta(); });
const csb = $("#consultaSaveBtn"); if (csb) csb.addEventListener("click", async () => { await saveConsulta($("#consultaEditor").value); consultaEditing = false; renderConsulta(); });
const ccb = $("#consultaCancelBtn"); if (ccb) ccb.addEventListener("click", () => { consultaEditing = false; renderConsulta(); });

// ===== Rolagens e Criaturas =====
const ATTR_NAMES = { physical: "Físico", agility: "Agilidade", will: "Vontade" };
async function loadRolls() { try { if (inOwlbear && OBR.room?.getMetadata) { const meta = await OBR.room.getMetadata(); if (Array.isArray(meta?.[ROLLS_NAMESPACE])) rollHistory = meta[ROLLS_NAMESPACE]; } else { const raw = localStorage.getItem("demono-rolls"); if (raw) rollHistory = JSON.parse(raw); } } catch (e) { console.error(e); } }
async function saveRolls() { try { if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [ROLLS_NAMESPACE]: rollHistory }); else localStorage.setItem("demono-rolls", JSON.stringify(rollHistory)); } catch (e) { console.error(e); } }
function getCurrentCharacterName() { if (isGM) return "Arauto do Caos"; const a = isViewingSelf() ? character : mySlots[activeSlotIndex]; return a?.name?.trim() || "Desgraçado"; }
function formatTime(ts) { try { return new Date(ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; } }
function showDiceOverlay({ label, sides, finalDie, detail, isDamage }) {
  const overlay = $("#diceOverlay"), labelEl = $("#diceOverlayLabel"), shapeEl = $("#diceOverlayShape"), valueEl = $("#diceOverlayValue"), detailEl = $("#diceOverlayDetail");
  if (!overlay) return; clearInterval(diceAnimTimer); clearTimeout(diceHideTimer);
  labelEl.textContent = label; detailEl.textContent = "Rolando...";
  shapeEl.classList.toggle("damage", Boolean(isDamage)); overlay.hidden = false;
  let ticks = 0;
  diceAnimTimer = setInterval(() => {
    ticks++; valueEl.textContent = String(die(sides));
    if (ticks >= 10) { clearInterval(diceAnimTimer); valueEl.textContent = String(finalDie); detailEl.textContent = detail; }
  }, 55);
  diceHideTimer = setTimeout(() => { overlay.hidden = true; }, 3200);
}
async function recordRoll({ kind, formula, total, isDamage }) {
  rollHistory = [{ id: String(Date.now() + Math.random()), character: getCurrentCharacterName(), kind, formula, total, isDamage: Boolean(isDamage), time: Date.now() }, ...rollHistory].slice(0, MAX_ROLL_HISTORY);
  if (viewingPlayerId === "rolls") renderRolls();
  await saveRolls();
}
function rollAttribute(attrKey) {
  if (isReadOnly() || !character) return;
  const mod = Number(character[attrKey]) || 0;
  const pen = getAttrPenalty(attrKey, character);
  const rolled = die(20);
  const total = rolled + mod - pen;
  const formula = `d20 (${rolled}) ${mod >= 0 ? "+" : "-"} ${Math.abs(mod)}${pen > 0 ? ` - ${pen}` : ""} = ${total}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — ${ATTR_NAMES[attrKey]}`, sides: 20, finalDie: rolled, detail: formula, isDamage: false });
  recordRoll({ kind: ATTR_NAMES[attrKey], formula, total, isDamage: false });
}
function rollDamage(sides, hand) {
  if (isReadOnly() || !character) return;
  const rolled = die(sides); const formula = `d${sides} = ${rolled}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — Dano (${hand})`, sides, finalDie: rolled, detail: formula, isDamage: true });
  recordRoll({ kind: `Dano — ${hand}`, formula, total: rolled, isDamage: true });
}
function renderRolls() {
  const list = $("#rollsList"), clearBtn = $("#clearRollsBtn"), gmDirect = $("#gmDirectDice");
  if (!list) return; if (gmDirect) gmDirect.hidden = !isGM; if (clearBtn) clearBtn.hidden = !isGM || !rollHistory.length;
  if (!rollHistory.length) { list.innerHTML = `<div class="rolls-empty">Nenhuma rolagem registrada.</div>`; return; }
  list.innerHTML = "";
  rollHistory.forEach(item => {
    const row = document.createElement("div"); row.className = "roll-entry" + (item.isDamage ? " damage" : "");
    row.innerHTML = `<div class="roll-meta"><span class="roll-character">${escapeHtml(item.character)}</span><span>${escapeHtml(item.kind)}</span><span>${formatTime(item.time)}</span></div><div class="roll-formula">${escapeHtml(item.formula)}</div><div class="roll-total">${escapeHtml(item.total)}</div>`;
    list.append(row);
  });
}
$$("[data-roll-attr]").forEach(b => b.addEventListener("click", () => rollAttribute(b.dataset.rollAttr)));
$$("[data-roll-dmg]").forEach(b => b.addEventListener("click", () => rollDamage(Number(b.dataset.rollDmg), b.dataset.hand || "Dano")));
$$("[data-roll-direct]").forEach(b => b.addEventListener("click", () => { const s = Number(b.dataset.rollDirect), r = die(s); showDiceOverlay({ label: `Arauto do Caos — d${s}`, sides: s, finalDie: r, detail: `d${s} = ${r}`, isDamage: false }); recordRoll({ kind: `Rolagem direta (d${s})`, formula: `d${s} = ${r}`, total: r, isDamage: false }); }));
const dov = $("#diceOverlay"); if (dov) dov.addEventListener("click", () => { clearInterval(diceAnimTimer); clearTimeout(diceHideTimer); dov.hidden = true; });
const crb = $("#clearRollsBtn"); if (crb) crb.addEventListener("click", async () => { if (!isGM || !confirm("Limpar histórico?")) return; rollHistory = []; renderRolls(); await saveRolls(); });

function createCreatureAttack() { return { id: String(Date.now() + Math.random()), name: "" }; }
function createCreature() { return { id: String(Date.now() + Math.random()), name: "", nd: "", blood: "", bloodMax: "", attacks: [createCreatureAttack()], description: "", collapsed: false }; }
function normalizeCreatures(raw) {
  if (!raw || typeof raw !== "object") return { hideRolls: false, items: [] };
  return { hideRolls: Boolean(raw.hideRolls), items: Array.isArray(raw.items) ? raw.items.map(c => ({ id: c?.id || String(Date.now() + Math.random()), name: c?.name || "", nd: c?.nd ?? "", blood: c?.blood ?? "", bloodMax: c?.bloodMax ?? "", attacks: Array.isArray(c?.attacks) && c.attacks.length ? c.attacks : [createCreatureAttack()], description: c?.description || "", collapsed: Boolean(c?.collapsed) })) : [] };
}
function scheduleSaveCreatures() { clearTimeout(creaturesSaveTimer); creaturesSaveTimer = setTimeout(saveCreatures, 250); }
async function saveCreatures() { try { saveGmSessionBackup(); if (inOwlbear) await OBR.player.setMetadata({ [CREATURES_NAMESPACE]: creaturesState }); else localStorage.setItem("demono-creatures", JSON.stringify(creaturesState)); } catch (e) { console.error(e); } }
async function loadCreatures() { try { if (inOwlbear) { const m = await OBR.player.getMetadata(); creaturesState = normalizeCreatures(m?.[CREATURES_NAMESPACE]); } else { const r = localStorage.getItem("demono-creatures"); creaturesState = normalizeCreatures(r ? JSON.parse(r) : null); } } catch { creaturesState = { hideRolls: false, items: [] }; } }
function renderCreatures() {
  const list = $("#creaturesList"), toggle = $("#hideCreatureRollsToggle"); if (toggle) toggle.checked = Boolean(creaturesState.hideRolls); if (!list) return; list.innerHTML = "";
  if (!creaturesState.items.length) { list.innerHTML = `<div class="creatures-empty">Nenhuma criatura cadastrada.</div>`; return; }
  creaturesState.items.forEach((c, cIdx) => {
    const card = document.createElement("div"); card.className = "creature-card" + (c.collapsed ? " collapsed" : "");
    const header = document.createElement("div"); header.className = "creature-header";
    const nIn = document.createElement("input"); nIn.value = c.name; nIn.placeholder = "Nome da criatura"; nIn.addEventListener("input", () => { c.name = nIn.value; scheduleSaveCreatures(); });
    const colBtn = document.createElement("button"); colBtn.type = "button"; colBtn.className = "creature-collapse-btn"; colBtn.textContent = c.collapsed ? "+" : "−"; colBtn.addEventListener("click", () => { c.collapsed = !c.collapsed; renderCreatures(); scheduleSaveCreatures(); });
    const rmBtn = document.createElement("button"); rmBtn.type = "button"; rmBtn.className = "creature-remove-btn"; rmBtn.textContent = "×"; rmBtn.addEventListener("click", () => { if (!confirm("Remover criatura?")) return; creaturesState.items.splice(cIdx, 1); renderCreatures(); scheduleSaveCreatures(); });
    header.append(nIn, colBtn, rmBtn);
    const body = document.createElement("div"); body.className = "creature-body";
    const stats = document.createElement("div"); stats.className = "creature-stats-row";
    stats.innerHTML = `<div class="creature-inline-stat"><span class="creature-inline-label">ND</span><input type="number" class="creature-nd-input" value="${escapeHtml(c.nd)}"></div><div class="creature-inline-stat"><span class="creature-inline-label">Sangue</span><div class="creature-blood-inputs"><input type="number" value="${escapeHtml(c.blood)}"><span class="blood-slash">/</span><input type="number" value="${escapeHtml(c.bloodMax)}"></div></div>`;
    const [ndIn, bCur, bMax] = stats.querySelectorAll("input");
    ndIn.addEventListener("input", () => { c.nd = ndIn.value; scheduleSaveCreatures(); });
    bCur.addEventListener("input", () => { c.blood = bCur.value; scheduleSaveCreatures(); });
    bMax.addEventListener("input", () => { c.bloodMax = bMax.value; scheduleSaveCreatures(); });
    const atks = document.createElement("div"); atks.className = "creature-attacks-block";
    c.attacks.forEach((a, idx) => {
      const r = document.createElement("div"); r.className = "creature-attack-row";
      const num = document.createElement("span"); num.className = "creature-attack-num"; num.textContent = String(idx + 1).padStart(2, "0");
      const aIn = document.createElement("input"); aIn.value = a.name; aIn.placeholder = `Ataque ${idx + 1}`; aIn.addEventListener("input", () => { a.name = aIn.value; scheduleSaveCreatures(); });
      const dg = document.createElement("div"); dg.className = "creature-attack-dice";
      [2, 4, 6, 8, 10, 12, 20].forEach(s => { const db = document.createElement("button"); db.type = "button"; db.className = "dice-btn dmg-btn"; db.textContent = `d${s}`; db.addEventListener("click", () => { const rol = die(s); showDiceOverlay({ label: `${c.name || "Criatura"} — ${a.name || "Ataque"}${creaturesState.hideRolls ? " (Oculta)" : ""}`, sides: s, finalDie: rol, detail: `d${s} = ${rol}`, isDamage: true }); if (!creaturesState.hideRolls) recordRoll({ kind: `Criatura — ${a.name || "Ataque"}`, formula: `d${s} = ${rol}`, total: rol, isDamage: true }); }); dg.append(db); });
      r.append(num, aIn, dg); atks.append(r);
    });
    const addABtn = document.createElement("button"); addABtn.type = "button"; addABtn.className = "small-button"; addABtn.textContent = "+ Adicionar ataque"; addABtn.addEventListener("click", () => { c.attacks.push(createCreatureAttack()); renderCreatures(); scheduleSaveCreatures(); });
    const desc = document.createElement("textarea"); desc.className = "creature-desc-area"; desc.rows = 2; desc.value = c.description; desc.placeholder = "Descrição..."; desc.addEventListener("input", () => { c.description = desc.value; scheduleSaveCreatures(); });
    body.append(stats, atks, addABtn, desc); card.append(header, body); list.append(card);
  });
}
const addCreatureBtn = $("#addCreatureBtn"); if (addCreatureBtn) addCreatureBtn.addEventListener("click", () => { creaturesState.items.push(createCreature()); renderCreatures(); scheduleSaveCreatures(); });
const hideCreatureRollsToggle = $("#hideCreatureRollsToggle"); if (hideCreatureRollsToggle) hideCreatureRollsToggle.addEventListener("change", () => { creaturesState.hideRolls = hideCreatureRollsToggle.checked; scheduleSaveCreatures(); });

// ===== Inicialização =====
if (OBR.isAvailable) {
  OBR.onReady(async () => {
    inOwlbear = true;
    myPlayerId = await OBR.player.getId();
    isGM = (await OBR.player.getRole()) === "GM";
    await Promise.all([loadCharacter(), loadShelter(), loadConsulta(), loadRolls(), loadTables(), loadCity()]);
    if (isGM) {
      await Promise.all([loadGmNotes(), loadCreatures(), loadDungeon()]);
      viewingPlayerId = "creatures";
      const party = await OBR.party.getPlayers();
      updateGMPanel(party); applyReadOnlyUI(); renderCreatures();
      OBR.party.onChange(players => { updateGMPanel(players); if (viewingPlayerId === "players") renderPlayersList(players); });
    } else {
      viewingPlayerId = "self-0";
      updateGMPanel([]); applyReadOnlyUI();
    }
    if (OBR.room?.onMetadataChange) {
      OBR.room.onMetadataChange(meta => {
        if (typeof meta?.[CONSULTA_NAMESPACE] === "string") { consultaMarkdown = meta[CONSULTA_NAMESPACE]; if (viewingPlayerId === "consulta" && !consultaEditing) renderConsulta(); }
        if (Array.isArray(meta?.[ROLLS_NAMESPACE])) { rollHistory = meta[ROLLS_NAMESPACE]; if (viewingPlayerId === "rolls") renderRolls(); }
        if (meta?.[SHELTER_NAMESPACE]) { shelterState = normalizeShelter(meta[SHELTER_NAMESPACE]); if (viewingPlayerId === "shelter") renderShelter(); }
        if (meta?.[TABLES_NAMESPACE]) { customTables = normalizeTables(meta[TABLES_NAMESPACE]); populateTablesEditor(); }
        if (Object.prototype.hasOwnProperty.call(meta || {}, CITY_NAMESPACE)) {
          cityState = normalizeCity(meta[CITY_NAMESPACE]);
          if (!isGM && !cityState.enabled && viewingPlayerId === "city") {
            viewingPlayerId = "self-0"; activeSlotIndex = 0; character = mySlots[0] || blankCharacter(); render();
          }
          updateGMPanel([]);
          if (viewingPlayerId === "city") renderCity();
        }
      });
    }
  });
} else {
  Promise.all([loadShelter(), loadConsulta(), loadRolls(), loadTables(), loadCity(), loadDungeon()]).then(() => {
    loadCharacter(); viewingPlayerId = "self-0"; updateGMPanel([]); applyReadOnlyUI();
  });
}
