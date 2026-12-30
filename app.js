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
let cityBuyerSlotIndex = 0;
let citySaveTimer = null;

let dungeonState = {
  turn: 0,
  torchRemaining: 6,
  encounterChance: 6,
  marchOrder: [],
  marchColumns: 1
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
let lastParty = [];
let activeNoteObservers = [];
let saveTimer = null;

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
    const name = parts[0].trim();
    const load = parts.slice(1).join("|").trim();
    return { name, load };
  }
  const m = s.match(/\((\d+(?:[.,]\d+)?)\)\s*$/);
  if (m) return { name: s, load: m[1] };
  if (s.includes("(-)")) return { name: s, load: "-" };
  return { name: s, load: "" };
}

function detectDieFromWeaponName(name) {
  const m = String(name || "").match(/\bd(2|4|6|8|10|12)\b/i);
  return m ? m[1] : "";
}

function populatePortraitOptions() {
  const sel = $("#portraitSelect");
  if (!sel || sel.options.length > 0) return;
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
    const localRaw = localStorage.getItem("demono-tables");
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[TABLES_NAMESPACE];
      if (!raw && localRaw && isGM) {
        raw = JSON.parse(localRaw);
        await OBR.room.setMetadata({ [TABLES_NAMESPACE]: normalizeTables(raw) });
      }
    } else if (localRaw) {
      raw = JSON.parse(localRaw);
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
  } catch (e) { console.error(e); }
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
    level: 1, xp: 0, portrait: "retrato-m-01.webp",
    physical: 0, agility: 0, will: 0, blood: 1, bloodMax: 1,
    weaponRight: "", weaponRightLoad: "", weaponRightDie: "",
    weaponLeft: "", weaponLeftLoad: "", weaponLeftDie: "",
    armor: "", armorRd: 0, armorLoad: "", traumas: Array(6).fill(""),
    corruption: 0, inventory: [], wealth: 0, notes: "", purchaseHistory: []
  };
}

function normalizeCharacter(raw) {
  const base = blankCharacter();
  if (!raw || typeof raw !== "object") return base;
  const merged = { ...base, ...raw };
  if (raw.bloodMax === undefined || raw.bloodMax === null || raw.bloodMax === "") {
    merged.bloodMax = Number(raw.blood) || base.bloodMax;
  }
  if (raw.notes === undefined || raw.notes === null) merged.notes = "";
  merged.level = raw.level !== undefined && raw.level !== null && raw.level !== "" ? Number(raw.level) || 1 : 1;
  merged.xp = raw.xp !== undefined && raw.xp !== null && raw.xp !== "" ? Number(raw.xp) || 0 : 0;
  merged.portrait = typeof raw.portrait === "string" && raw.portrait.trim() ? raw.portrait.trim() : "retrato-m-01.webp";
  merged.weaponLeftDie = raw.weaponLeftDie !== undefined ? String(raw.weaponLeftDie) : detectDieFromWeaponName(merged.weaponLeft);
  merged.weaponRightDie = raw.weaponRightDie !== undefined ? String(raw.weaponRightDie) : detectDieFromWeaponName(merged.weaponRight);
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
  c.weaponRightDie = detectDieFromWeaponName(wEntry.name) || "4";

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
  const armorRd = Number(c.armorRd) || 0;
  const armorPenalty = armorRd >= 3 ? 1 : 0;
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
  if (!bloodAttr || !character) return;
  const isDead = Number(character.blood) <= 0;
  bloodAttr.classList.toggle("blood-dead", isDead);
  if (deadIcon) deadIcon.hidden = !isDead;
}

function updatePortraitPreview() {
  const img = $("#portraitPreview");
  if (!img || !character) return;
  const file = (character.portrait && String(character.portrait).trim()) ? String(character.portrait).trim() : "retrato-m-01.webp";
  img.style.display = "block";
  img.src = `/demono-owlbear/retratos/${file}`;
}

function updateDamageButtons() {
  if (!character) return;
  const ro = isReadOnly();
  const lBtn = $("#rollLeftDmgBtn");
  const rBtn = $("#rollRightDmgBtn");
  const lDie = character.weaponLeftDie;
  const rDie = character.weaponRightDie;
  if (lBtn) {
    lBtn.textContent = lDie ? `d${lDie}` : "—";
    lBtn.disabled = ro || !lDie;
  }
  if (rBtn) {
    rBtn.textContent = rDie ? `d${rDie}` : "—";
    rBtn.disabled = ro || !rDie;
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
    if (excess > 0) {
      msgs.push(getEncumbranceFullMessage(excess));
    }
    if (armorPenalty > 0) {
      msgs.push(`Armadura pesada (RD 3+): -1 em Agilidade.`);
    }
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
        ? (excess > 0 ? `Sobrecarga (-${formattedExcess}) + Armadura pesada RD 3+ (-1)` : "Armadura pesada RD 3+ (-1)")
        : `Sobrecarga (-${formattedExcess})`;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  });
}

function hasLocalBackup() {
  try {
    return Boolean(localStorage.getItem(SLOTS_BACKUP_KEY) || localStorage.getItem("demono-character-backup"));
  } catch { return false; }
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
  const onShelter = viewingPlayerId === "shelter";
  const onConsulta = viewingPlayerId === "consulta";
  const onRolls = viewingPlayerId === "rolls";
  const onCreatures = viewingPlayerId === "creatures";
  const onCity = viewingPlayerId === "city";
  const onDungeon = viewingPlayerId === "dungeon";
  const onSheet = !(onPlayers || onNotes || onShelter || onConsulta || onRolls || onCreatures || onCity || onDungeon);

  const sheet = $(".sheet");
  const playersView = $("#playersView");
  const notesView = $("#gmNotesView");
  const shelterView = $("#shelterView");
  const consultaView = $("#consultaView");
  const rollsView = $("#rollsView");
  const creaturesView = $("#creaturesView");
  const cityView = $("#cityView");
  const dungeonView = $("#dungeonView");

  if (sheet) sheet.hidden = !onSheet;
  if (playersView) playersView.hidden = !onPlayers;
  if (notesView) notesView.hidden = !onNotes;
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
  if (restoreBtn) restoreBtn.hidden = ro || !onSheet || !hasLocalBackup();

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
  if (key === "physical" || key === "weaponLeftLoad" || key === "weaponRightLoad" || key === "armorLoad" || key === "armorRd") {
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
    formula: `d${list.length} (${idx + 1}) — ${traumaText}`,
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
      await saveShelter();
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
    localStorage.setItem("demono-character-backup", JSON.stringify(character));
    localStorage.setItem(SLOTS_BACKUP_KEY, JSON.stringify(mySlots));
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
    const rawLocalSlots = localStorage.getItem("demono-slots") || localStorage.getItem(SLOTS_BACKUP_KEY);
    const rawLocalLegacy = localStorage.getItem("demono-character") || localStorage.getItem("demono-character-backup");
    if (inOwlbear) {
      const meta = await OBR.player.getMetadata();
      if (Array.isArray(meta?.[SLOTS_NAMESPACE]) && meta[SLOTS_NAMESPACE].length) slots = meta[SLOTS_NAMESPACE];
      if (meta?.[NAMESPACE]) legacy = meta[NAMESPACE];
      if (!slots && !legacy && rawLocalSlots) {
        slots = JSON.parse(rawLocalSlots);
        await OBR.player.setMetadata({
          [NAMESPACE]: normalizeCharacter(slots[0]),
          [SLOTS_NAMESPACE]: slots.map(normalizeCharacter)
        });
      } else if (!slots && !legacy && rawLocalLegacy) {
        legacy = JSON.parse(rawLocalLegacy);
      }
    } else {
      if (rawLocalSlots) slots = JSON.parse(rawLocalSlots);
      if (rawLocalLegacy) legacy = JSON.parse(rawLocalLegacy);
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
  cityBuyerSlotIndex = 0;
  character = mySlots[0];
  render();
}

function selectPlayerTab(playerId, party) {
  if (isViewingSelf()) mySlots[activeSlotIndex] = character;
  viewingPlayerId = playerId;

  if (playerId === "players") { applyReadOnlyUI(); renderPlayersList(party); updateGMPanel(party); return; }
  if (playerId === "gm-notes") { applyReadOnlyUI(); renderGmNotes(); updateGMPanel(party); return; }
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
  } else {
    const target = (party || []).find(p => p.id === playerId);
    character = normalizeCharacter(target?.metadata?.[NAMESPACE]);
    const infoEl = $("#gmViewingInfo");
    if (infoEl) infoEl.textContent = `Jogador: ${target?.name || "Desconhecido"}`;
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

  const effectiveParty = Array.isArray(party) ? party : lastParty;
  const otherPlayers = isGM ? effectiveParty.filter(p => p.id !== myPlayerId) : [];
  const specialTabs = new Set(["self", "self-0", "self-1", "players", "gm-notes", "shelter", "consulta", "rolls", "creatures", "city", "dungeon"]);

  if ((previous === "gm-notes" || previous === "creatures" || previous === "players" || previous === "dungeon") && !isGM) {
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
  } else if (!specialTabs.has(previous)) {
    const pid = String(previous).split("::")[0];
    if (!otherPlayers.some(p => p.id === pid)) {
      viewingPlayerId = isGM ? "players" : "self-0";
      if (!isGM) {
        activeSlotIndex = 0;
        character = mySlots[0] || blankCharacter();
        render();
      }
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
          lastParty = await OBR.party.getPlayers();
          selectPlayerTab(id, lastParty);
          return;
        } catch (e) { console.error(e); }
      }
      selectPlayerTab(id, lastParty);
    });
    return btn;
  };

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

  tabsRoot.append(createTab("shelter", "Abrigo", "🏠︎"));

  if (isGM || cityState.enabled) {
    tabsRoot.append(createTab("city", "Cidade", "⛪︎"));
  }
}

// ===== Modal de Histórico de Compras na aba Jogadores =====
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

function renderPlayersList(party) {
  const list = $("#playersList");
  if (!list) return;
  const effectiveParty = Array.isArray(party) ? party : lastParty;
  const otherPlayers = effectiveParty.filter(p => p.id !== myPlayerId);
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

      const card = document.createElement("div");
      card.className = "player-card";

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

      addPill(`Nv ${sheet.level || 1}`);
      addPill(`FÍS ${sheet.physical}`);
      addPill(`AGI ${sheet.agility}`);
      addPill(`VON ${sheet.will}`);
      addPill(`Sangue ${sheet.blood}/${sheet.bloodMax}`);
      addPill(`RD ${sheet.armorRd || 0}`);
      addPill(`Corrupção ${sheet.corruption}/36`);
      if (excess > 0) addPill(`Carga -${fmtExcess}`, true);
      if (armorPenalty > 0) addPill(`Arm. Pesada -1 AGI`, true);

      info.append(charEl, ownerEl, statsEl);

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
      historyBtn.title = "Ver histórico de compras deste personagem na Cidade";
      historyBtn.addEventListener("click", () => {
        openPurchaseHistoryModal(charName, sheet.purchaseHistory);
      });

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "small-button primary";
      openBtn.textContent = "Abrir ficha →";
      openBtn.addEventListener("click", async () => {
        const targetId = `${p.id}::${idx}`;
        if (inOwlbear) {
          try {
            lastParty = await OBR.party.getPlayers();
            selectPlayerTab(targetId, lastParty);
            return;
          } catch (e) { console.error(e); }
        }
        selectPlayerTab(targetId, lastParty);
      });

      actions.append(historyBtn, openBtn);
      card.append(info, actions);
      list.append(card);
    });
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
      ? raw.marchOrder.map(m => ({
          id: m?.id || String(Date.now() + Math.random()),
          name: typeof m?.name === "string" ? m.name : ""
        }))
      : []
  };
}

function scheduleSaveDungeon() {
  clearTimeout(dungeonSaveTimer);
  dungeonSaveTimer = setTimeout(saveDungeon, 200);
}

async function saveDungeon() {
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-dungeon", JSON.stringify(dungeonState));
    if (inOwlbear && OBR.room?.setMetadata) {
      await OBR.room.setMetadata({ [DUNGEON_NAMESPACE]: dungeonState });
    }
  } catch (e) { console.error(e); }
}

async function loadDungeon() {
  try {
    let raw = null;
    const localRaw = localStorage.getItem("demono-dungeon");
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[DUNGEON_NAMESPACE];
      if (!raw && localRaw && isGM) {
        raw = JSON.parse(localRaw);
        await OBR.room.setMetadata({ [DUNGEON_NAMESPACE]: normalizeDungeon(raw) });
      }
    } else if (localRaw) {
      raw = JSON.parse(localRaw);
    }
    dungeonState = normalizeDungeon(raw);
  } catch (e) {
    console.error(e);
    dungeonState = normalizeDungeon(null);
  }
}

function formatDungeonTime(turns) {
  const totalMin = turns * 10;
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  return `${totalMin} min (${hrs}h ${String(mins).padStart(2, "0")}min)`;
}

function renderDungeon() {
  const turnEl = $("#dungeonTurnValue");
  const timeEl = $("#dungeonTimeElapsed");
  const torchEl = $("#dungeonTorchValue");
  const torchBlock = $("#dungeonTorchBlock");
  const encEl = $("#dungeonEncounterValue");
  const encBlock = $("#dungeonEncounterBlock");
  const encChanceIn = $("#dungeonEncounterChanceInput");
  const encBtn = $("#dungeonRollEncounterBtn");
  const restEl = $("#dungeonRestValue");
  const restBlock = $("#dungeonRestBlock");
  const alertsEl = $("#dungeonAlerts");
  const marchList = $("#dungeonMarchList");
  const colsBtn = $("#dungeonToggleColsBtn");

  const t = dungeonState.turn;
  const torch = dungeonState.torchRemaining;
  const chance = Math.max(2, Number(dungeonState.encounterChance) || 6);
  const encDue = t > 0 && t % 2 === 0;
  const encIn = encDue ? 0 : (2 - (t % 2));
  const restDue = t > 0 && t % 6 === 0;
  const restIn = restDue ? 0 : (6 - (t % 6));

  if (turnEl) turnEl.textContent = String(t);
  if (timeEl) timeEl.textContent = formatDungeonTime(t);
  if (torchEl) torchEl.textContent = `${torch} / 6`;
  if (torchBlock) {
    torchBlock.classList.toggle("alert-red", torch === 0);
    torchBlock.classList.toggle("alert-yellow", torch === 1);
  }
  if (encEl) encEl.textContent = encDue ? "RODAR AGORA!" : `Em ${encIn} turno(s)`;
  if (encBlock) encBlock.classList.toggle("alert-yellow", encDue);
  if (encChanceIn && document.activeElement !== encChanceIn) encChanceIn.value = String(chance);
  if (encBtn) encBtn.textContent = `Testar (1d${chance})`;
  if (restEl) restEl.textContent = restDue ? "PAUSA AGORA!" : `Em ${restIn} turno(s)`;
  if (restBlock) restBlock.classList.toggle("alert-yellow", restDue);

  if (colsBtn) {
    colsBtn.textContent = dungeonState.marchColumns === 2 ? "1 coluna" : "Em duplas (2 col.)";
    colsBtn.disabled = !isGM;
  }

  if (alertsEl) {
    const msgs = [];
    if (torch === 0) msgs.push({ text: "Tocha apagou! O grupo está na escuridão.", danger: true });
    else if (torch === 1) msgs.push({ text: "Tocha está no fim (1 turno restante).", danger: false });
    if (encDue) msgs.push({ text: `Hora do teste de encontro (1 em ${chance}).`, danger: false });
    if (restDue) msgs.push({ text: "Hora da pausa para descanso (a cada 6 turnos / 1 hora).", danger: false });
    if (msgs.length) {
      alertsEl.innerHTML = "";
      msgs.forEach(m => {
        const div = document.createElement("div");
        div.className = "dungeon-alert-item" + (m.danger ? " danger" : "");
        div.textContent = m.text;
        alertsEl.append(div);
      });
      alertsEl.hidden = false;
    } else {
      alertsEl.innerHTML = "";
      alertsEl.hidden = true;
    }
  }

  ["#dungeonResetTurnsBtn", "#dungeonPrevTurnBtn", "#dungeonNextTurnBtn", "#dungeonRelightTorchBtn", "#dungeonRollEncounterBtn", "#dungeonEncounterChanceInput", "#dungeonSyncPartyBtn", "#dungeonAddMarchBtn"].forEach(sel => {
    const el = $(sel);
    if (el) el.disabled = !isGM;
  });

  if (!marchList) return;
  marchList.classList.toggle("two-cols", dungeonState.marchColumns === 2);
  marchList.innerHTML = "";
  if (!dungeonState.marchOrder.length) {
    marchList.innerHTML = `<div class="dungeon-march-empty">Nenhum personagem na ordem de marcha. Clique em "Sincronizar jogadores" ou "+ Adicionar".</div>`;
    return;
  }

  dungeonState.marchOrder.forEach((entry, idx) => {
    const row = document.createElement("div");
    row.className = "dungeon-march-row";

    const pos = document.createElement("span");
    pos.className = "dungeon-march-pos";
    pos.textContent = String(idx + 1);

    const nameIn = document.createElement("input");
    nameIn.type = "text";
    nameIn.value = entry.name;
    nameIn.placeholder = "Nome do personagem";
    nameIn.disabled = !isGM;
    nameIn.addEventListener("input", () => {
      entry.name = nameIn.value;
      scheduleSaveDungeon();
    });

    row.append(pos, nameIn);

    if (isGM) {
      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "small-button march-ctrl-btn";
      upBtn.textContent = "▲";
      upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", () => {
        if (idx === 0) return;
        const arr = dungeonState.marchOrder;
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        renderDungeon();
        scheduleSaveDungeon();
      });

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "small-button march-ctrl-btn";
      downBtn.textContent = "▼";
      downBtn.disabled = idx === dungeonState.marchOrder.length - 1;
      downBtn.addEventListener("click", () => {
        const arr = dungeonState.marchOrder;
        if (idx >= arr.length - 1) return;
        [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
        renderDungeon();
        scheduleSaveDungeon();
      });

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "remove march-ctrl-btn";
      rmBtn.textContent = "×";
      rmBtn.title = "Remover da fila";
      rmBtn.addEventListener("click", () => {
        dungeonState.marchOrder = dungeonState.marchOrder.filter(x => x.id !== entry.id);
        renderDungeon();
        scheduleSaveDungeon();
      });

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
  if (encBtn) encBtn.textContent = `Testar (1d${val})`;
  scheduleSaveDungeon();
});

const dNextBtn = $("#dungeonNextTurnBtn");
if (dNextBtn) dNextBtn.addEventListener("click", () => {
  if (!isGM) return;
  dungeonState.turn += 1;
  if (dungeonState.torchRemaining > 0) dungeonState.torchRemaining -= 1;
  renderDungeon();
  saveDungeon();
});

const dPrevBtn = $("#dungeonPrevTurnBtn");
if (dPrevBtn) dPrevBtn.addEventListener("click", () => {
  if (!isGM || dungeonState.turn <= 0) return;
  dungeonState.turn -= 1;
  if (dungeonState.torchRemaining < 6) dungeonState.torchRemaining += 1;
  renderDungeon();
  saveDungeon();
});

const dResetBtn = $("#dungeonResetTurnsBtn");
if (dResetBtn) dResetBtn.addEventListener("click", () => {
  if (!isGM || !confirm("Zerar contador de turnos e recarregar a tocha (6/6)?")) return;
  dungeonState.turn = 0;
  dungeonState.torchRemaining = 6;
  renderDungeon();
  saveDungeon();
});

const dRelightBtn = $("#dungeonRelightTorchBtn");
if (dRelightBtn) dRelightBtn.addEventListener("click", () => {
  if (!isGM) return;
  dungeonState.torchRemaining = 6;
  renderDungeon();
  saveDungeon();
});

const dRollEncBtn = $("#dungeonRollEncounterBtn");
if (dRollEncBtn) dRollEncBtn.addEventListener("click", () => {
  if (!isGM) return;
  const chance = Math.max(2, Math.min(100, Number(dungeonState.encounterChance) || 6));
  const rolled = die(chance);
  const detail = rolled === 1 ? `d${chance} = 1 — ENCONTRO!` : `d${chance} = ${rolled} — Nenhum encontro.`;
  showDiceOverlay({
    label: `Teste de Encontro (1 em ${chance})`,
    sides: chance,
    finalDie: rolled,
    detail,
    isDamage: rolled === 1
  });
});

const dToggleColsBtn = $("#dungeonToggleColsBtn");
if (dToggleColsBtn) dToggleColsBtn.addEventListener("click", () => {
  if (!isGM) return;
  dungeonState.marchColumns = dungeonState.marchColumns === 2 ? 1 : 2;
  renderDungeon();
  saveDungeon();
});

const dSyncBtn = $("#dungeonSyncPartyBtn");
if (dSyncBtn) dSyncBtn.addEventListener("click", async () => {
  if (!isGM) return;
  if (inOwlbear) {
    try { lastParty = await OBR.party.getPlayers(); } catch (e) { console.error(e); }
  }
  const otherPlayers = lastParty.filter(p => p.id !== myPlayerId);
  const existingNames = new Set(dungeonState.marchOrder.map(m => m.name.toLowerCase().trim()));
  otherPlayers.forEach(p => {
    const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
      ? p.metadata[SLOTS_NAMESPACE]
      : [p.metadata?.[NAMESPACE]];
    slots.forEach((raw, idx) => {
      const sheet = normalizeCharacter(raw);
      const name = (sheet.name && sheet.name.trim()) ? sheet.name.trim() : `${p.name || "Jogador"} (${idx + 1})`;
      if (!existingNames.has(name.toLowerCase())) {
        dungeonState.marchOrder.push({
          id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
          name
        });
        existingNames.add(name.toLowerCase());
      }
    });
  });
  renderDungeon();
  saveDungeon();
});

const dAddMarchBtn = $("#dungeonAddMarchBtn");
if (dAddMarchBtn) dAddMarchBtn.addEventListener("click", () => {
  if (!isGM) return;
  dungeonState.marchOrder.push({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    name: ""
  });
  renderDungeon();
  scheduleSaveDungeon();
});

const deleteSlotBtn = $("#deleteSlotBtn");
if (deleteSlotBtn) {
  deleteSlotBtn.addEventListener("click", () => {
    if (isReadOnly() || mySlots.length <= 1) return;
    const name = (character?.name && character.name.trim()) ? character.name.trim() : `Ficha ${activeSlotIndex + 1}`;
    if (!confirm(`Excluir permanentemente "${name}"?`)) return;
    mySlots.splice(activeSlotIndex, 1);
    activeSlotIndex = 0;
    cityBuyerSlotIndex = 0;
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
    try {
      const rawSlots = localStorage.getItem(SLOTS_BACKUP_KEY);
      if (rawSlots) {
        const parsedSlots = JSON.parse(rawSlots);
        if (Array.isArray(parsedSlots) && parsedSlots.length) {
          if (!confirm(`Restaurar ${parsedSlots.length} ficha(s) do último backup local?`)) return;
          mySlots = parsedSlots.slice(0, MAX_CHARACTER_SLOTS).map(normalizeCharacter);
          activeSlotIndex = 0;
          cityBuyerSlotIndex = 0;
          viewingPlayerId = "self-0";
          character = mySlots[0];
          render();
          saveCharacter();
          updateGMPanel(lastParty);
          return;
        }
      }
      const raw = localStorage.getItem("demono-character-backup");
      if (!raw) { alert("Nenhum backup local encontrado."); return; }
      if (!confirm("Restaurar o último backup local e substituir a ficha atual?")) return;
      character = normalizeCharacter(JSON.parse(raw));
      mySlots[activeSlotIndex] = character;
      render();
      saveCharacter();
      updateGMPanel(lastParty);
    } catch (e) { alert("Não foi possível restaurar o backup: " + e.message); }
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
      const msg = when
        ? `Restaurar o backup local da sessão de ${when}?\nIsso substituirá Consulta, Masmorra, Arauto, Criaturas, Abrigo, Cidade e Listas de Sorteio.`
        : "Restaurar o último backup local da sessão do mestre?";
      if (!confirm(msg)) return;

      if (data.gmNotes) {
        gmFolders = normalizeGmFolders(data.gmNotes);
        activeGmFolderId = data.gmNotes.activeFolderId || gmFolders[0].id;
        gmNotes = getActiveGmFolder().notes;
        await saveGmNotes();
      }
      if (data.creatures) { creaturesState = normalizeCreatures(data.creatures); await saveCreatures(); }
      if (typeof data.consulta === "string") { consultaMarkdown = data.consulta; await saveConsulta(consultaMarkdown); }
      if (data.shelter) { shelterState = normalizeShelter(data.shelter); await saveShelter(); }
      if (data.tables) { customTables = normalizeTables(data.tables); populateTablesEditor(); await saveTables(); }
      if (data.city) { cityState = normalizeCity(data.city); await saveCity(); }
      if (data.dungeon) { dungeonState = normalizeDungeon(data.dungeon); await saveDungeon(); }

      updateGMPanel(lastParty);
      if (viewingPlayerId === "gm-notes") renderGmNotes();
      if (viewingPlayerId === "creatures") renderCreatures();
      if (viewingPlayerId === "consulta") renderConsulta();
      if (viewingPlayerId === "shelter") renderShelter();
      if (viewingPlayerId === "city") renderCity();
      if (viewingPlayerId === "dungeon") renderDungeon();
    } catch (e) { alert("Não foi possível restaurar a sessão: " + e.message); }
  });
}

const saveAllPlayersBtn = $("#saveAllPlayersBtn");
if (saveAllPlayersBtn) {
  saveAllPlayersBtn.addEventListener("click", async () => {
    if (!isGM) return;
    if (inOwlbear) {
      try { lastParty = await OBR.party.getPlayers(); } catch (e) { console.error(e); }
    }
    const otherPlayers = lastParty.filter(p => p.id !== myPlayerId);
    if (!otherPlayers.length) { alert("Nenhum jogador conectado na sala."); return; }
    otherPlayers.forEach(p => {
      const slots = Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
        ? p.metadata[SLOTS_NAMESPACE]
        : (p.metadata?.[NAMESPACE] ? [p.metadata[NAMESPACE]] : [blankCharacter()]);
      const safePlayerName = sanitizeFilename(p.name || "Jogador");
      slots.forEach((slotData, idx) => {
        const normalized = normalizeCharacter(slotData);
        const safeCharName = sanitizeFilename(normalized.name || `Ficha_${idx + 1}`);
        const payload = { game: "DEMONO", version: 4, character: normalized };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Demono-Personagem-${safePlayerName}-${safeCharName}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  });
}

function generate() {
  if (isReadOnly()) return;
  if (character && (character.name || character.inventory.length) && !confirm("Sortear outro desgraçado vai substituir a ficha atual. Salve antes, se quiser guardá-lo. Continuar?")) {
    return;
  }
  character = generatedCharacter();
  mySlots[activeSlotIndex] = character;
  render();
  saveCharacter();
  updateGMPanel(lastParty);
}

async function exportCharacter() {
  if (isGM) {
    let playersData = [];
    if (inOwlbear) {
      try {
        lastParty = await OBR.party.getPlayers();
        playersData = lastParty
          .filter(p => p.id !== myPlayerId)
          .map(p => ({
            id: p.id,
            name: p.name || "Jogador",
            slots: Array.isArray(p.metadata?.[SLOTS_NAMESPACE]) && p.metadata[SLOTS_NAMESPACE].length
              ? p.metadata[SLOTS_NAMESPACE]
              : (p.metadata?.[NAMESPACE] ? [p.metadata[NAMESPACE]] : [])
          }));
      } catch (e) { console.error(e); }
    }
    const payload = {
      game: "DEMONO",
      version: 7,
      type: "gm-archive",
      gmNotes: { folders: gmFolders, activeFolderId: activeGmFolderId },
      creatures: creaturesState,
      consulta: consultaMarkdown,
      shelter: shelterState,
      tables: customTables,
      city: cityState,
      dungeon: dungeonState,
      players: playersData
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Demono-Arquivo_Mestre.json";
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
      if (isGM && data?.type === "gm-archive") {
        if (!confirm("Importar o Arquivo do Mestre e substituir Arauto, Criaturas, Consulta, Masmorra, Listas de Sorteio, Cidade e Abrigo (Baú)?")) return;
        gmFolders = normalizeGmFolders(data.gmNotes);
        activeGmFolderId = gmFolders[0].id;
        gmNotes = gmFolders[0].notes;
        creaturesState = normalizeCreatures(data.creatures);
        if (typeof data.consulta === "string") { consultaMarkdown = data.consulta; await saveConsulta(consultaMarkdown); }
        if (data.shelter) { shelterState = normalizeShelter(data.shelter); await saveShelter(); }
        if (data.tables) { customTables = normalizeTables(data.tables); populateTablesEditor(); await saveTables(); }
        if (data.city) { cityState = normalizeCity(data.city); await saveCity(); }
        if (data.dungeon) { dungeonState = normalizeDungeon(data.dungeon); await saveDungeon(); }
        await saveGmNotes();
        await saveCreatures();
        if (viewingPlayerId === "gm-notes") renderGmNotes();
        if (viewingPlayerId === "creatures") renderCreatures();
        if (viewingPlayerId === "consulta") renderConsulta();
        if (viewingPlayerId === "shelter") renderShelter();
        if (viewingPlayerId === "city") renderCity();
        if (viewingPlayerId === "dungeon") renderDungeon();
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
  el.addEventListener("input", () => {
    updateField(el.dataset.field, el.type === "number" ? Number(el.value) : el.value);
  });
  if (el.tagName === "SELECT") {
    el.addEventListener("change", () => {
      updateField(el.dataset.field, el.value);
    });
  }
});

const rollLeftDmgBtn = $("#rollLeftDmgBtn");
if (rollLeftDmgBtn) rollLeftDmgBtn.addEventListener("click", () => {
  const sides = Number(character?.weaponLeftDie);
  if (sides) rollDamage(sides, "Mão esquerda");
});
const rollRightDmgBtn = $("#rollRightDmgBtn");
if (rollRightDmgBtn) rollRightDmgBtn.addEventListener("click", () => {
  const sides = Number(character?.weaponRightDie);
  if (sides) rollDamage(sides, "Mão direita");
});

$("#generate").addEventListener("click", generate);
const rollTraumaBtn = $("#rollTraumaBtn");
if (rollTraumaBtn) rollTraumaBtn.addEventListener("click", rollRandomTrauma);
$("#export").addEventListener("click", exportCharacter);
$("#import").addEventListener("click", () => {
  if (!isGM && isReadOnly()) return;
  $("#fileInput").click();
});
$("#fileInput").addEventListener("change", e => {
  if (e.target.files[0]) importCharacter(e.target.files[0]);
  e.target.value = "";
});
$("#addItem").addEventListener("click", () => {
  if (isReadOnly()) return;
  character.inventory.push({ name: "", load: "" });
  renderInventory();
  updateLoadSummary();
  scheduleSave();
});

if (OBR.isAvailable) {
  OBR.onReady(async () => {
    inOwlbear = true;
    myPlayerId = await OBR.player.getId();
    const role = await OBR.player.getRole();
    isGM = role === "GM";
    await loadCharacter();
    await loadShelter();
    await loadConsulta();
    await loadRolls();
    await loadTables();
    await loadCity();
    await loadDungeon();

    if (isGM) {
      await loadGmNotes();
      await loadCreatures();
      viewingPlayerId = "dungeon";
      lastParty = await OBR.party.getPlayers();
      updateGMPanel(lastParty);
      applyReadOnlyUI();
      renderDungeon();
      OBR.party.onChange(players => {
        lastParty = players;
        updateGMPanel(lastParty);
        if (viewingPlayerId === "players") renderPlayersList(lastParty);
      });
    } else {
      viewingPlayerId = "self-0";
      updateGMPanel(lastParty);
      applyReadOnlyUI();
    }

    if (OBR.room?.onMetadataChange) {
      OBR.room.onMetadataChange(meta => {
        if (typeof meta?.[CONSULTA_NAMESPACE] === "string") {
          consultaMarkdown = meta[CONSULTA_NAMESPACE];
          if (viewingPlayerId === "consulta" && !consultaEditing) renderConsulta();
        }
        if (Array.isArray(meta?.[ROLLS_NAMESPACE])) {
          rollHistory = meta[ROLLS_NAMESPACE];
          if (viewingPlayerId === "rolls") renderRolls();
        }
        if (meta?.[SHELTER_NAMESPACE]) {
          shelterState = normalizeShelter(meta[SHELTER_NAMESPACE]);
          if (viewingPlayerId === "shelter") renderShelter();
        }
        if (meta?.[TABLES_NAMESPACE]) {
          customTables = normalizeTables(meta[TABLES_NAMESPACE]);
          populateTablesEditor();
        }
        if (meta?.[CITY_NAMESPACE] !== undefined) {
          cityState = normalizeCity(meta[CITY_NAMESPACE]);
          updateGMPanel(lastParty);
          if (viewingPlayerId === "city") {
            if (!isGM && !cityState.enabled) {
              viewingPlayerId = "self-0";
              activeSlotIndex = 0;
              character = mySlots[0] || blankCharacter();
              render();
              applyReadOnlyUI();
            } else {
              renderCity();
            }
          }
        }
        if (meta?.[DUNGEON_NAMESPACE]) {
          dungeonState = normalizeDungeon(meta[DUNGEON_NAMESPACE]);
          if (viewingPlayerId === "dungeon") renderDungeon();
        }
      });
    }
  });
} else {
  Promise.all([loadShelter(), loadConsulta(), loadRolls(), loadTables(), loadCity(), loadDungeon()]).then(() => {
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
  const catalog = Array.isArray(raw.catalog) && raw.catalog.length
    ? raw.catalog.map(s => String(s || "").trim()).filter(Boolean)
    : [...DEFAULT_CITY_CATALOG];
  const shops = Array.isArray(raw.shops)
    ? raw.shops.map(s => ({
        id: s?.id || String(Date.now() + Math.random()),
        name: typeof s?.name === "string" && s.name.trim() ? s.name.trim() : "Comércio",
        desc: typeof s?.desc === "string" ? s.desc : "",
        category: typeof s?.category === "string" ? s.category : "",
        visible: s?.visible === true || s?.visible === "true",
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
  return { enabled: raw.enabled === true || raw.enabled === "true", catalog, shops };
}

function scheduleSaveCity() { clearTimeout(citySaveTimer); citySaveTimer = setTimeout(saveCity, 120); }
async function saveCity() {
  try {
    saveGmSessionBackup();
    const payload = JSON.parse(JSON.stringify(cityState));
    localStorage.setItem("demono-city", JSON.stringify(payload));
    if (inOwlbear && OBR.room?.setMetadata) {
      await OBR.room.setMetadata({ [CITY_NAMESPACE]: payload });
    }
  } catch (e) { console.error(e); }
}
async function loadCity() {
  try {
    let raw = null;
    const localRaw = localStorage.getItem("demono-city");
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[CITY_NAMESPACE];
      if (!raw && localRaw && isGM) {
        raw = JSON.parse(localRaw);
        await OBR.room.setMetadata({ [CITY_NAMESPACE]: normalizeCity(raw) });
      }
    } else if (localRaw) {
      raw = JSON.parse(localRaw);
    }
    cityState = normalizeCity(raw);
  } catch (e) { console.error(e); cityState = normalizeCity(null); }
}

function getCityCartDetails() {
  const validIds = new Set();
  const entries = [];
  let total = 0;
  let count = 0;
  cityState.shops.forEach(shop => {
    shop.items.forEach(item => {
      validIds.add(item.id);
      const qty = Number(cityCart[item.id]) || 0;
      if (qty > 0) {
        entries.push({ shopName: shop.name, item, qty });
        total += item.price * qty;
        count += qty;
      }
    });
  });
  Object.keys(cityCart).forEach(id => { if (!validIds.has(id)) delete cityCart[id]; });
  return { entries, total, count };
}

function updateCityBuyerSelector() {
  const wrap = $("#cityBuyerWrap");
  const select = $("#cityBuyerSelect");
  const goldBadge = $("#cityPlayerGold");
  if (isGM) {
    if (wrap) wrap.hidden = true;
    if (goldBadge) goldBadge.hidden = true;
    return;
  }
  if (!mySlots.length) return;
  if (cityBuyerSlotIndex >= mySlots.length || cityBuyerSlotIndex < 0) cityBuyerSlotIndex = activeSlotIndex || 0;

  if (wrap && select) {
    wrap.hidden = false;
    select.innerHTML = "";
    mySlots.forEach((slot, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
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
if (cityBuyerSelectEl) {
  cityBuyerSelectEl.addEventListener("change", () => {
    cityBuyerSlotIndex = Number(cityBuyerSelectEl.value) || 0;
    updateCityCartBar();
  });
}

function updateCityCartBar() {
  updateCityBuyerSelector();
  const bar = $("#cityCartBar");
  if (!bar) return;
  if (isGM) { bar.hidden = true; return; }
  const { total, count } = getCityCartDetails();
  bar.hidden = count === 0;
  const countEl = $("#cityCartCount");
  const totalEl = $("#cityCartTotal");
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
  const picked = shuffled.slice(0, Math.max(1, Math.min(qty, shuffled.length)));
  shop.items = picked.map(p => ({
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

  const shopsToShow = isGM ? cityState.shops : cityState.shops.filter(s => s.visible);
  list.innerHTML = "";

  if (!shopsToShow.length) {
    list.innerHTML = `<div class="city-empty">${isGM ? 'Nenhum comércio cadastrado. Clique em "+ Comércio".' : 'Nenhum comércio aberto no momento.'}</div>`;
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
    const nameEl = document.createElement("div");
    nameEl.className = "city-shop-name";
    nameEl.textContent = shop.name + (!shop.visible && isGM ? " (Oculto)" : "");
    const descEl = document.createElement("div");
    descEl.className = "city-shop-desc";
    descEl.textContent = shop.desc || (shop.category ? `Categoria: ${shop.category}` : "");
    heading.append(nameEl, descEl);
    header.append(heading);

    if (isGM) {
      const actions = document.createElement("div");
      actions.className = "city-shop-gm-actions";

      const visLabel = document.createElement("label");
      visLabel.className = "creatures-visibility-toggle";
      visLabel.title = "Exibir ou ocultar este comércio dos jogadores";
      const visChk = document.createElement("input");
      visChk.type = "checkbox"; visChk.checked = Boolean(shop.visible);
      visChk.addEventListener("change", async () => {
        shop.visible = visChk.checked;
        renderCity();
        await saveCity();
      });
      const visSpan = document.createElement("span"); visSpan.textContent = "Visível";
      visLabel.append(visChk, visSpan);

      const qtyInput = document.createElement("input");
      qtyInput.type = "number"; qtyInput.min = "1"; qtyInput.max = "20"; qtyInput.value = "3";
      qtyInput.className = "city-qty-input"; qtyInput.title = "Quantidade de itens/serviços para sortear";

      const rollBtn = document.createElement("button");
      rollBtn.type = "button"; rollBtn.className = "small-button"; rollBtn.textContent = "Sortear";
      rollBtn.addEventListener("click", () => {
        rollRandomShopItems(shop, Math.max(1, Number(qtyInput.value) || 3));
        renderCity(); saveCity();
      });

      const editBtn = document.createElement("button");
      editBtn.type = "button"; editBtn.className = "small-button"; editBtn.textContent = "Editar";
      editBtn.addEventListener("click", () => {
        const newName = prompt("Nome do comércio:", shop.name);
        if (!newName || !newName.trim()) return;
        const newDesc = prompt("Descrição curta:", shop.desc || "") ?? shop.desc;
        const newCat = prompt("Categoria no catálogo (para o sorteio):", shop.category || "") ?? shop.category;
        shop.name = newName.trim(); shop.desc = newDesc.trim(); shop.category = newCat.trim();
        renderCity(); saveCity();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button"; delBtn.className = "creature-remove-btn"; delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        if (!confirm(`Remover "${shop.name}"?`)) return;
        cityState.shops = cityState.shops.filter(s => s.id !== shop.id);
        renderCity(); saveCity();
      });

      actions.append(visLabel, qtyInput, rollBtn, editBtn, delBtn);
      header.append(actions);
    }

    const itemsList = document.createElement("div");
    itemsList.className = "city-items-list";

    if (!shop.items.length) {
      const empty = document.createElement("div");
      empty.className = "city-item-meta";
      empty.textContent = "Nenhum item ou serviço disponível no momento.";
      itemsList.append(empty);
    } else {
      shop.items.forEach(item => {
        const row = document.createElement("div");
        row.className = "city-item-row";

        const info = document.createElement("div");
        info.className = "city-item-info";
        const iName = document.createElement("span");
        iName.className = "city-item-name";
        iName.textContent = item.name;
        const iMeta = document.createElement("span");
        iMeta.className = "city-item-meta";
        const typeLabel = item.type === "servico" ? "Serviço" : "Item";
        const loadPart = item.type === "item" && item.load ? ` • Carga ${item.load}` : "";
        iMeta.textContent = `${item.price} ouro • ${typeLabel}${loadPart}`;
        info.append(iName, iMeta);

        const controls = document.createElement("div");
        controls.className = "city-item-controls";

        if (!isGM) {
          const minus = document.createElement("button");
          minus.type = "button"; minus.className = "city-cart-btn"; minus.textContent = "−";
          minus.addEventListener("click", () => {
            const cur = Number(cityCart[item.id]) || 0;
            if (cur <= 1) delete cityCart[item.id]; else cityCart[item.id] = cur - 1;
            qtySpan.textContent = String(Number(cityCart[item.id]) || 0);
            updateCityCartBar();
          });
          const qtySpan = document.createElement("span");
          qtySpan.className = "city-cart-qty";
          qtySpan.textContent = String(Number(cityCart[item.id]) || 0);
          const plus = document.createElement("button");
          plus.type = "button"; plus.className = "city-cart-btn"; plus.textContent = "+";
          plus.addEventListener("click", () => {
            cityCart[item.id] = (Number(cityCart[item.id]) || 0) + 1;
            qtySpan.textContent = String(cityCart[item.id]);
            updateCityCartBar();
          });
          controls.append(minus, qtySpan, plus);
        }

        if (isGM) {
          const rmItem = document.createElement("button");
          rmItem.type = "button"; rmItem.className = "remove"; rmItem.textContent = "×";
          rmItem.addEventListener("click", () => {
            shop.items = shop.items.filter(x => x.id !== item.id);
            renderCity(); saveCity();
          });
          controls.append(rmItem);
        }

        row.append(info, controls);
        itemsList.append(row);
      });
    }

    card.append(header, itemsList);

    if (isGM) {
      const addRow = document.createElement("div");
      addRow.className = "city-add-item-row";
      const inName = document.createElement("input"); inName.placeholder = "Nome do item ou serviço";
      const inPrice = document.createElement("input"); inPrice.type = "number"; inPrice.min = "0"; inPrice.placeholder = "Ouro"; inPrice.style.width = "64px";
      const inLoad = document.createElement("input"); inLoad.placeholder = "Carga"; inLoad.style.width = "56px";
      const inType = document.createElement("select"); inType.innerHTML = `<option value="item">Item</option><option value="servico">Serviço</option>`;
      const addBtn = document.createElement("button"); addBtn.type = "button"; addBtn.className = "small-button"; addBtn.textContent = "+ Adicionar";
      addBtn.addEventListener("click", () => {
        const name = inName.value.trim(); if (!name) return;
        shop.items.push({
          id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
          name, price: Math.max(0, Number(inPrice.value) || 0), load: inLoad.value.trim(), type: inType.value === "servico" ? "servico" : "item"
        });
        renderCity(); saveCity();
      });
      addRow.append(inName, inPrice, inLoad, inType, addBtn);
      card.append(addRow);
    }

    list.append(card);
  });

  updateCityCartBar();
}

const cityVisibleToggle = $("#cityVisibleToggle");
if (cityVisibleToggle) cityVisibleToggle.addEventListener("change", async () => {
  if (!isGM) return;
  cityState.enabled = cityVisibleToggle.checked;
  updateGMPanel(lastParty);
  await saveCity();
});

const toggleCityCatalogBtn = $("#toggleCityCatalogBtn");
const cityCatalogPanel = $("#cityCatalogPanel");
if (toggleCityCatalogBtn && cityCatalogPanel) {
  toggleCityCatalogBtn.addEventListener("click", () => {
    if (!isGM) return;
    cityCatalogPanel.hidden = !cityCatalogPanel.hidden;
    if (!cityCatalogPanel.hidden) { const inp = $("#cityCatalogInput"); if (inp) inp.value = cityState.catalog.join("\n"); }
  });
}

const saveCityCatalogBtn = $("#saveCityCatalogBtn");
if (saveCityCatalogBtn) saveCityCatalogBtn.addEventListener("click", async () => {
  if (!isGM) return;
  const inp = $("#cityCatalogInput");
  const lines = (inp ? inp.value : "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  cityState.catalog = lines.length ? lines : [...DEFAULT_CITY_CATALOG];
  await saveCity();
  if (cityCatalogPanel) cityCatalogPanel.hidden = true;
});

const resetCityCatalogBtn = $("#resetCityCatalogBtn");
if (resetCityCatalogBtn) resetCityCatalogBtn.addEventListener("click", async () => {
  if (!isGM || !confirm("Restaurar o catálogo geral da Cidade para o padrão?")) return;
  cityState.catalog = [...DEFAULT_CITY_CATALOG];
  const inp = $("#cityCatalogInput"); if (inp) inp.value = cityState.catalog.join("\n");
  await saveCity();
});

const addShopBtn = $("#addShopBtn");
if (addShopBtn) addShopBtn.addEventListener("click", async () => {
  if (!isGM) return;
  const name = prompt("Nome do novo comércio:", "Novo Comércio");
  if (!name || !name.trim()) return;
  const desc = prompt("Descrição curta (ex.: Compra e venda):", "") || "";
  const category = prompt("Categoria no catálogo (para o sorteio):", name.trim()) || "";
  cityState.shops.push({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    name: name.trim(), desc: desc.trim(), category: category.trim(), visible: false, items: []
  });
  renderCity();
  await saveCity();
});

const cityCartClearBtn = $("#cityCartClearBtn");
if (cityCartClearBtn) cityCartClearBtn.addEventListener("click", () => { cityCart = {}; renderCity(); });

const cityCartBuyBtn = $("#cityCartBuyBtn");
if (cityCartBuyBtn) {
  cityCartBuyBtn.addEventListener("click", async () => {
    if (isGM) return;
    const chosenIdx = Math.max(0, Math.min(mySlots.length - 1, cityBuyerSlotIndex));
    const targetChar = mySlots[chosenIdx];
    if (!targetChar) return;
    const { entries, total, count } = getCityCartDetails();
    if (count === 0) return;
    const currentGold = Number(targetChar.wealth) || 0;
    const charName = (targetChar.name && targetChar.name.trim()) ? targetChar.name.trim() : `Ficha ${chosenIdx + 1}`;
    if (currentGold < total) {
      alert(`Ouro insuficiente para ${charName}! Total: ${total} ouro • Disponível: ${currentGold}.`);
      return;
    }
    if (!confirm(`Confirmar compra de ${count} item(ns)/serviço(s) por ${total} ouro com ${charName}?`)) return;

    targetChar.wealth = currentGold - total;
    const boughtSummary = [];
    entries.forEach(({ item, qty }) => {
      if (item.type === "item") {
        for (let i = 0; i < qty; i++) {
          targetChar.inventory.push({ name: item.name, load: item.load ?? "" });
        }
      }
      boughtSummary.push(`${qty}x ${item.name}`);
    });

    if (!Array.isArray(targetChar.purchaseHistory)) targetChar.purchaseHistory = [];
    targetChar.purchaseHistory.unshift({
      time: Date.now(),
      items: boughtSummary,
      total
    });
    if (targetChar.purchaseHistory.length > 50) targetChar.purchaseHistory = targetChar.purchaseHistory.slice(0, 50);

    cityCart = {};
    mySlots[chosenIdx] = targetChar;
    if (chosenIdx === activeSlotIndex) character = targetChar;
    await saveCharacter();
    await recordRoll({
      kind: `Compra na Cidade (${charName})`,
      formula: `${boughtSummary.join(", ")} (-${total} ouro)`,
      total: `-${total}`,
      isDamage: false
    });
    renderCity();
    if (chosenIdx === activeSlotIndex) updateLoadSummary();
  });
}

// ===== Notas com formatação e largura fixa (1/3, 1/2, 100%) =====
function disconnectNoteObservers() {
  activeNoteObservers.forEach(ro => ro.disconnect());
  activeNoteObservers = [];
}
function escapeHtmlBasic(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function formatNoteInitialContent(note) {
  if (typeof note.html === "string" && note.html.trim()) return note.html;
  const plain = typeof note.text === "string" ? note.text : "";
  return escapeHtmlBasic(plain).replace(/\r?\n/g, "<br>");
}
function createGmNote() {
  return {
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    text: "", html: "", width: "100%", height: "180px", widthMode: "100"
  };
}
function normalizeNoteItem(n) {
  const mode = n?.widthMode === "33" || n?.widthMode === "50" || n?.widthMode === "100" ? n.widthMode : "100";
  return {
    id: n?.id || String(Date.now() + Math.random()),
    text: typeof n?.text === "string" ? n.text : "",
    html: typeof n?.html === "string" ? n.html : "",
    widthMode: mode,
    width: typeof n?.width === "string" && n.width ? n.width : "100%",
    height: typeof n?.height === "string" && n.height ? n.height : "180px"
  };
}

function buildNoteCard({ note, listRef, onRemove, onReorder, onSave, placeholder, boardSelector }) {
  const card = document.createElement("div");
  card.className = `gm-note-card note-w-${note.widthMode || "100"}`;
  card.dataset.noteId = note.id;
  card.draggable = false;
  if (note.height) card.style.height = note.height;

  const header = document.createElement("div");
  header.className = "gm-note-header";
  header.title = "Arraste pela alça superior para reordenar";

  const dragHandle = document.createElement("span");
  dragHandle.className = "gm-note-drag";
  dragHandle.textContent = "⋮⋮";

  const tools = document.createElement("div");
  tools.className = "gm-note-tools";

  const editor = document.createElement("div");
  editor.className = "gm-note-editor";
  editor.contentEditable = "true";
  editor.dataset.placeholder = placeholder;
  editor.innerHTML = formatNoteInitialContent(note);

  const execFormat = (cmd, value = null) => {
    editor.focus();
    document.execCommand(cmd, false, value);
    note.html = editor.innerHTML;
    note.text = editor.innerText;
    onSave();
  };

  const makeFmtBtn = (label, title, onClick) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "gm-note-tool-btn"; btn.textContent = label; btn.title = title;
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); onClick(); });
    return btn;
  };

  const btnTitle = makeFmtBtn("T", "Título (alternar H3 / normal)", () => {
    const current = document.queryCommandValue("formatBlock");
    if (String(current).toLowerCase().includes("h3")) execFormat("formatBlock", "P");
    else execFormat("formatBlock", "H3");
  });
  const btnBold = makeFmtBtn("B", "Negrito", () => execFormat("bold"));
  const btnItalic = makeFmtBtn("I", "Itálico", () => execFormat("italic"));
  const btnList = makeFmtBtn("• Lista", "Inserir lista com marcadores", () => execFormat("insertUnorderedList"));

  tools.append(btnTitle, btnBold, btnItalic, btnList);

  const widthGroup = document.createElement("div");
  widthGroup.className = "gm-note-width-group";
  [
    { mode: "33", label: "1/3" },
    { mode: "50", label: "1/2" },
    { mode: "100", label: "100%" }
  ].forEach(({ mode, label }) => {
    const wb = document.createElement("button");
    wb.type = "button";
    wb.className = "gm-note-tool-btn" + ((note.widthMode || "100") === mode ? " active" : "");
    wb.textContent = label;
    wb.title = `Largura ${label}`;
    wb.addEventListener("click", () => {
      note.widthMode = mode;
      note.width = "";
      card.style.width = "";
      card.classList.remove("note-w-33", "note-w-50", "note-w-100");
      card.classList.add(`note-w-${mode}`);
      widthGroup.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      wb.classList.add("active");
      onSave();
    });
    widthGroup.append(wb);
  });

  const removeBtn = document.createElement("button");
  removeBtn.type = "button"; removeBtn.className = "gm-note-remove"; removeBtn.textContent = "×"; removeBtn.title = "Remover nota";
  removeBtn.addEventListener("click", onRemove);

  header.append(dragHandle, tools, widthGroup, removeBtn);

  dragHandle.addEventListener("mousedown", () => { card.draggable = true; });
  dragHandle.addEventListener("mouseup", () => { card.draggable = false; });

  card.addEventListener("dragstart", (e) => {
    onReorder.setDragged(note.id);
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", note.id);
  });
  card.addEventListener("dragend", () => {
    onReorder.setDragged(null);
    card.draggable = false;
    card.classList.remove("dragging");
    $$(boardSelector + " .gm-note-card").forEach(el => el.classList.remove("drag-over"));
  });
  card.addEventListener("dragover", (e) => {
    const dragged = onReorder.getDragged();
    if (!dragged || dragged === note.id) return;
    e.preventDefault(); e.dataTransfer.dropEffect = "move";
    card.classList.add("drag-over");
  });
  card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
  card.addEventListener("drop", (e) => {
    const dragged = onReorder.getDragged();
    if (!dragged || dragged === note.id) return;
    e.preventDefault(); card.classList.remove("drag-over");
    const fromIndex = listRef.findIndex(n => n.id === dragged);
    const toIndex = listRef.findIndex(n => n.id === note.id);
    if (fromIndex === -1 || toIndex === -1) return;
    const [moved] = listRef.splice(fromIndex, 1);
    listRef.splice(toIndex, 0, moved);
    onReorder.rerender(); onSave();
  });

  editor.addEventListener("paste", (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, text);
  });
  editor.addEventListener("input", () => {
    note.html = editor.innerHTML;
    note.text = editor.innerText;
    onSave();
  });

  if (typeof ResizeObserver !== "undefined") {
    let initialized = false;
    const ro = new ResizeObserver(() => {
      if (!initialized) { initialized = true; return; }
      if (card.style.height && card.style.height !== note.height) {
        note.height = card.style.height;
        onSave();
      }
    });
    ro.observe(card);
    activeNoteObservers.push(ro);
  }

  card.append(header, editor);
  return card;
}

function createGmFolder(name) {
  return { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name: name || "Nova pasta", notes: [createGmNote()] };
}
function normalizeGmFolders(raw) {
  if (Array.isArray(raw)) {
    const legacyNotes = raw.length ? raw.map(normalizeNoteItem) : [createGmNote()];
    return [{ id: "default", name: "Geral", notes: legacyNotes }];
  }
  if (raw && typeof raw === "object" && Array.isArray(raw.folders) && raw.folders.length) {
    return raw.folders.map(f => ({
      id: f?.id || String(Date.now() + Math.random()),
      name: typeof f?.name === "string" && f.name.trim() ? f.name.trim() : "Pasta",
      notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()]
    }));
  }
  return [{ id: "default", name: "Geral", notes: [createGmNote()] }];
}
function getActiveGmFolder() {
  if (!gmFolders.length) gmFolders = [{ id: "default", name: "Geral", notes: [createGmNote()] }];
  let folder = gmFolders.find(f => f.id === activeGmFolderId);
  if (!folder) { folder = gmFolders[0]; activeGmFolderId = folder.id; }
  return folder;
}
function scheduleSaveGmNotes() { clearTimeout(gmNotesSaveTimer); gmNotesSaveTimer = setTimeout(saveGmNotes, 250); }
async function saveGmNotes() {
  const payload = { folders: gmFolders, activeFolderId: activeGmFolderId };
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-gm-notes", JSON.stringify(payload));
    if (inOwlbear) await OBR.player.setMetadata({ [GM_NOTES_NAMESPACE]: payload });
  } catch (e) { console.error(e); }
}
async function loadGmNotes() {
  try {
    let raw = null;
    const localRaw = localStorage.getItem("demono-gm-notes");
    if (inOwlbear) {
      const meta = await OBR.player.getMetadata();
      raw = meta?.[GM_NOTES_NAMESPACE];
      if (!raw && localRaw) {
        raw = JSON.parse(localRaw);
        await OBR.player.setMetadata({ [GM_NOTES_NAMESPACE]: raw });
      }
    } else if (localRaw) {
      raw = JSON.parse(localRaw);
    }
    gmFolders = normalizeGmFolders(raw);
    activeGmFolderId = (raw && typeof raw === "object" && raw.activeFolderId) ? raw.activeFolderId : gmFolders[0].id;
    gmNotes = getActiveGmFolder().notes;
  } catch (e) {
    console.error(e);
    gmFolders = [{ id: "default", name: "Geral", notes: [createGmNote()] }];
    activeGmFolderId = "default";
    gmNotes = gmFolders[0].notes;
  }
}
function renderGmFoldersBar() {
  const root = $("#gmFoldersList"); if (!root) return;
  root.innerHTML = "";
  const active = getActiveGmFolder();
  gmFolders.forEach(folder => {
    const tab = document.createElement("div");
    tab.className = "gm-folder-tab" + (folder.id === active.id ? " active" : "");
    tab.addEventListener("click", () => { activeGmFolderId = folder.id; gmNotes = getActiveGmFolder().notes; renderGmNotes(); scheduleSaveGmNotes(); });
    const nameSpan = document.createElement("span"); nameSpan.textContent = folder.name; tab.append(nameSpan);
    const actions = document.createElement("span"); actions.className = "gm-folder-actions";
    const renameBtn = document.createElement("button");
    renameBtn.type = "button"; renameBtn.className = "gm-folder-icon-btn"; renameBtn.textContent = "✎";
    renameBtn.addEventListener("click", e => {
      e.stopPropagation();
      const next = prompt("Nome da pasta:", folder.name);
      if (next && next.trim()) { folder.name = next.trim(); renderGmFoldersBar(); scheduleSaveGmNotes(); }
    });
    actions.append(renameBtn);
    if (gmFolders.length > 1) {
      const delBtn = document.createElement("button");
      delBtn.type = "button"; delBtn.className = "gm-folder-icon-btn del"; delBtn.textContent = "×";
      delBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (!confirm(`Excluir a pasta "${folder.name}" e todas as suas notas?`)) return;
        gmFolders = gmFolders.filter(f => f.id !== folder.id);
        activeGmFolderId = gmFolders[0].id;
        gmNotes = getActiveGmFolder().notes;
        renderGmNotes(); scheduleSaveGmNotes();
      });
      actions.append(delBtn);
    }
    tab.append(actions); root.append(tab);
  });
}
function renderGmNotes() {
  const board = $("#gmNotesBoard"); if (!board) return;
  disconnectNoteObservers();
  const activeFolder = getActiveGmFolder();
  gmNotes = activeFolder.notes;
  renderGmFoldersBar();
  board.innerHTML = "";
  gmNotes.forEach(note => {
    board.append(buildNoteCard({
      note, listRef: gmNotes, placeholder: "notas do arauto...", boardSelector: "#gmNotesBoard", onSave: scheduleSaveGmNotes,
      onRemove: () => {
        if (gmNotes.length > 1 && !confirm("Remover este campo de nota?")) return;
        const folder = getActiveGmFolder();
        folder.notes = folder.notes.filter(n => n.id !== note.id);
        if (folder.notes.length === 0) folder.notes.push(createGmNote());
        gmNotes = folder.notes;
        renderGmNotes(); scheduleSaveGmNotes();
      },
      onReorder: { getDragged: () => draggedNoteId, setDragged: (id) => { draggedNoteId = id; }, rerender: renderGmNotes }
    }));
  });
}
const addGmFolderBtn = $("#addGmFolder");
if (addGmFolderBtn) addGmFolderBtn.addEventListener("click", () => {
  const name = prompt("Nome da nova pasta:", "Nova pasta"); if (!name || !name.trim()) return;
  const folder = createGmFolder(name.trim()); gmFolders.push(folder); activeGmFolderId = folder.id; gmNotes = folder.notes;
  renderGmNotes(); scheduleSaveGmNotes();
});
const addGmNoteBtn = $("#addGmNote");
if (addGmNoteBtn) addGmNoteBtn.addEventListener("click", () => {
  const activeFolder = getActiveGmFolder(); activeFolder.notes.push(createGmNote()); gmNotes = activeFolder.notes;
  renderGmNotes(); scheduleSaveGmNotes();
});

const toggleTablesEditorBtn = $("#toggleTablesEditorBtn");
const gmTablesPanel = $("#gmTablesPanel");
if (toggleTablesEditorBtn && gmTablesPanel) {
  toggleTablesEditorBtn.addEventListener("click", () => { gmTablesPanel.hidden = !gmTablesPanel.hidden; if (!gmTablesPanel.hidden) populateTablesEditor(); });
}
const saveTablesBtn = $("#saveTablesBtn");
if (saveTablesBtn) saveTablesBtn.addEventListener("click", async () => {
  const splitLines = (id, fallback) => {
    const el = $(id);
    const lines = (el ? el.value : "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    return lines.length ? lines : [...fallback];
  };
  customTables = {
    weapons: splitLines("#tableWeaponsInput", DEFAULT_WEAPONS),
    armors: splitLines("#tableArmorsInput", DEFAULT_ARMORS),
    equipment: splitLines("#tableEquipmentInput", DEFAULT_EQUIPMENT),
    traumas: splitLines("#tableTraumasInput", DEFAULT_TRAUMAS)
  };
  await saveTables(); populateTablesEditor(); if (gmTablesPanel) gmTablesPanel.hidden = true;
});
const resetTablesBtn = $("#resetTablesBtn");
if (resetTablesBtn) resetTablesBtn.addEventListener("click", async () => {
  if (!confirm("Restaurar todas as listas de sorteio para o padrão?")) return;
  customTables = normalizeTables(null); populateTablesEditor(); await saveTables();
});

function normalizeShelter(raw) {
  const chest = Array.isArray(raw?.chest) ? raw.chest.map(i => ({ name: i?.name ?? "", load: i?.load ?? "" })) : [];
  const chestGold = Number(raw?.chestGold) || 0;
  const folders = Array.isArray(raw?.folders)
    ? raw.folders.map(f => ({
        id: f?.id || String(Date.now() + Math.random()),
        name: typeof f?.name === "string" && f.name.trim() ? f.name.trim() : "Nota",
        notes: Array.isArray(f?.notes) && f.notes.length ? f.notes.map(normalizeNoteItem) : [createGmNote()]
      }))
    : [];
  const activeFolderId = raw?.activeFolderId === "chest" || folders.some(f => f.id === raw?.activeFolderId) ? raw.activeFolderId : "chest";
  return { chest, chestGold, folders, activeFolderId };
}
function scheduleSaveShelter() { clearTimeout(shelterSaveTimer); shelterSaveTimer = setTimeout(saveShelter, 250); }
async function saveShelter() {
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-shelter", JSON.stringify(shelterState));
    if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [SHELTER_NAMESPACE]: shelterState });
  } catch (e) { console.error(e); }
}
async function loadShelter() {
  try {
    let raw = null;
    const localRaw = localStorage.getItem("demono-shelter");
    if (inOwlbear && OBR.room?.getMetadata) {
      const meta = await OBR.room.getMetadata();
      raw = meta?.[SHELTER_NAMESPACE];
      if (!raw && localRaw && isGM) {
        raw = JSON.parse(localRaw);
        await OBR.room.setMetadata({ [SHELTER_NAMESPACE]: normalizeShelter(raw) });
      }
    } else if (localRaw) {
      raw = JSON.parse(localRaw);
    }
    shelterState = normalizeShelter(raw);
  } catch (e) { console.error(e); shelterState = { chest: [], chestGold: 0, folders: [], activeFolderId: "chest" }; }
}
function renderShelterChest() {
  const goldInput = $("#chestGoldInput"); if (goldInput) goldInput.value = shelterState.chestGold ?? 0;
  const root = $("#chestInventory"); if (!root) return;
  root.innerHTML = "";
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
        mySlots.forEach((slot, idx) => {
          const opt = document.createElement("option"); opt.value = String(idx);
          opt.textContent = (slot?.name && slot.name.trim()) ? slot.name.trim() : `Ficha ${idx + 1}`;
          if (idx === activeSlotIndex) opt.selected = true;
          targetSelect.append(opt);
        });
        row.append(targetSelect);
      }
      const toBagBtn = document.createElement("button"); toBagBtn.type = "button"; toBagBtn.className = "move-item-btn"; toBagBtn.textContent = "← Mochila";
      toBagBtn.addEventListener("click", async () => {
        const chosenIdx = targetSelect ? Number(targetSelect.value) : activeSlotIndex;
        const targetChar = mySlots[chosenIdx]; if (!targetChar) return;
        const [moved] = shelterState.chest.splice(i, 1);
        if (!Array.isArray(targetChar.inventory)) targetChar.inventory = [];
        targetChar.inventory.push({ name: moved?.name ?? "", load: moved?.load ?? "" });
        mySlots[chosenIdx] = targetChar;
        if (chosenIdx === activeSlotIndex) character = targetChar;
        renderShelterChest(); await saveShelter(); await saveCharacter();
      });
      row.append(toBagBtn);
    }

    const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove"; remove.textContent = "×";
    remove.addEventListener("click", () => { shelterState.chest.splice(i, 1); renderShelterChest(); scheduleSaveShelter(); });
    row.append(remove); root.append(row);
  });
}

const chestGoldInput = $("#chestGoldInput");
if (chestGoldInput) chestGoldInput.addEventListener("input", () => { shelterState.chestGold = Math.max(0, Number(chestGoldInput.value) || 0); scheduleSaveShelter(); });

function renderShelterFoldersBar() {
  const root = $("#shelterFoldersList"); if (!root) return;
  root.innerHTML = "";
  const chestTab = document.createElement("div");
  chestTab.className = "gm-folder-tab" + (shelterState.activeFolderId === "chest" ? " active" : "");
  chestTab.textContent = "Baú";
  chestTab.addEventListener("click", () => { shelterState.activeFolderId = "chest"; renderShelter(); });
  root.append(chestTab);
  shelterState.folders.forEach(folder => {
    const tab = document.createElement("div");
    tab.className = "gm-folder-tab" + (shelterState.activeFolderId === folder.id ? " active" : "");
    tab.addEventListener("click", () => { shelterState.activeFolderId = folder.id; renderShelter(); });
    const nameSpan = document.createElement("span"); nameSpan.textContent = folder.name; tab.append(nameSpan);
    const actions = document.createElement("span"); actions.className = "gm-folder-actions";
    const renameBtn = document.createElement("button"); renameBtn.type = "button"; renameBtn.className = "gm-folder-icon-btn"; renameBtn.textContent = "✎";
    renameBtn.addEventListener("click", e => {
      e.stopPropagation();
      const next = prompt("Nome da pasta:", folder.name);
      if (next && next.trim()) { folder.name = next.trim(); renderShelterFoldersBar(); scheduleSaveShelter(); }
    });
    const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "gm-folder-icon-btn del"; delBtn.textContent = "×";
    delBtn.addEventListener("click", e => {
      e.stopPropagation();
      if (!confirm(`Excluir a pasta "${folder.name}" e todas as suas notas?`)) return;
      shelterState.folders = shelterState.folders.filter(f => f.id !== folder.id);
      shelterState.activeFolderId = "chest";
      renderShelter(); scheduleSaveShelter();
    });
    actions.append(renameBtn, delBtn); tab.append(actions); root.append(tab);
  });
}
function renderShelterNotes() {
  const board = $("#shelterNotesBoard"); if (!board) return;
  disconnectNoteObservers();
  const folder = shelterState.folders.find(f => f.id === shelterState.activeFolderId); if (!folder) return;
  board.innerHTML = "";
  folder.notes.forEach(note => {
    board.append(buildNoteCard({
      note, listRef: folder.notes, placeholder: "notas do abrigo...", boardSelector: "#shelterNotesBoard", onSave: scheduleSaveShelter,
      onRemove: () => {
        if (folder.notes.length > 1 && !confirm("Remover este campo de nota?")) return;
        folder.notes = folder.notes.filter(n => n.id !== note.id);
        if (folder.notes.length === 0) folder.notes.push(createGmNote());
        renderShelterNotes(); scheduleSaveShelter();
      },
      onReorder: { getDragged: () => draggedShelterNoteId, setDragged: (id) => { draggedShelterNoteId = id; }, rerender: renderShelterNotes }
    }));
  });
}
function renderShelter() {
  renderShelterFoldersBar();
  const isChest = shelterState.activeFolderId === "chest";
  const chestPanel = $("#shelterChestPanel"), notesPanel = $("#shelterNotesPanel");
  if (chestPanel) chestPanel.hidden = !isChest;
  if (notesPanel) notesPanel.hidden = isChest;
  if (isChest) renderShelterChest(); else renderShelterNotes();
}
const addChestItemBtn = $("#addChestItem");
if (addChestItemBtn) addChestItemBtn.addEventListener("click", () => { shelterState.chest.push({ name: "", load: "" }); renderShelterChest(); scheduleSaveShelter(); });
const addShelterFolderBtn = $("#addShelterFolder");
if (addShelterFolderBtn) addShelterFolderBtn.addEventListener("click", () => {
  const name = prompt("Nome da nova pasta:", "Nova pasta"); if (!name || !name.trim()) return;
  const folder = createGmFolder(name.trim()); shelterState.folders.push(folder); shelterState.activeFolderId = folder.id;
  renderShelter(); scheduleSaveShelter();
});
const addShelterNoteBtn = $("#addShelterNote");
if (addShelterNoteBtn) addShelterNoteBtn.addEventListener("click", () => {
  const folder = shelterState.folders.find(f => f.id === shelterState.activeFolderId); if (!folder) return;
  folder.notes.push(createGmNote()); renderShelterNotes(); scheduleSaveShelter();
});

function escapeHtml(str) { return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function formatInlineMd(str) { return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>"); }
function renderMarkdownLite(md) {
  const lines = String(md || "").split(/\r?\n/);
  let html = ""; let inTable = false;
  const closeTable = () => { if (inTable) { html += "</tbody></table>"; inTable = false; } };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw) { closeTable(); continue; }
    if (raw.startsWith("|") && raw.endsWith("|")) {
      const cells = raw.slice(1, -1).split("|").map(c => c.trim());
      if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;
      if (!inTable) { inTable = true; html += "<table><thead><tr>" + cells.map(c => `<th>${formatInlineMd(c)}</th>`).join("") + "</tr></thead><tbody>"; }
      else { html += "<tr>" + cells.map(c => `<td>${formatInlineMd(c)}</td>`).join("") + "</tr>"; }
      continue;
    }
    closeTable();
    if (raw.startsWith("# ")) html += `<h2>${formatInlineMd(raw.slice(2))}</h2>`;
    else if (raw.startsWith("## ")) html += `<h2>${formatInlineMd(raw.slice(3))}</h2>`;
    else html += `<p>${formatInlineMd(raw)}</p>`;
  }
  closeTable();
  return html;
}
function applyConsultaFilter() {
  const renderEl = $("#consultaRender"); if (!renderEl) return;
  const q = consultaSearchTerm.trim().toLowerCase();
  renderEl.querySelectorAll("mark.consulta-hit").forEach(m => m.replaceWith(document.createTextNode(m.textContent)));
  renderEl.normalize();
  if (!q) { renderEl.querySelectorAll("p, tr, h2, table").forEach(el => { el.hidden = false; }); return; }
  renderEl.querySelectorAll("p").forEach(p => { p.hidden = !p.textContent.toLowerCase().includes(q); });
  renderEl.querySelectorAll("table").forEach(table => {
    let anyVisible = false;
    table.querySelectorAll("tbody tr").forEach(tr => { const match = tr.textContent.toLowerCase().includes(q); tr.hidden = !match; if (match) anyVisible = true; });
    table.hidden = !anyVisible;
  });
  renderEl.querySelectorAll("h2").forEach(h => { h.hidden = !h.textContent.toLowerCase().includes(q); });
  const walker = document.createTreeWalker(renderEl, NodeFilter.SHOW_TEXT, null);
  const textNodes = []; let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement && !node.parentElement.closest("[hidden]") && node.nodeValue.toLowerCase().includes(q)) textNodes.push(node);
  }
  textNodes.forEach(t => {
    const val = t.nodeValue, lower = val.toLowerCase(), frag = document.createDocumentFragment();
    let idx = 0, found;
    while ((found = lower.indexOf(q, idx)) !== -1) {
      if (found > idx) frag.append(document.createTextNode(val.slice(idx, found)));
      const mark = document.createElement("mark"); mark.className = "consulta-hit"; mark.textContent = val.slice(found, found + q.length);
      frag.append(mark); idx = found + q.length;
    }
    if (idx < val.length) frag.append(document.createTextNode(val.slice(idx)));
    t.replaceWith(frag);
  });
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
    saveGmSessionBackup(); localStorage.setItem("demono-consulta", consultaMarkdown);
    if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [CONSULTA_NAMESPACE]: consultaMarkdown });
  } catch (e) { console.error(e); }
}
function renderConsulta() {
  const renderEl = $("#consultaRender"), editorEl = $("#consultaEditor"), gmControls = $("#consultaGmControls");
  const roBadge = $("#consultaReadonlyBadge"), editBtn = $("#consultaToggleEdit"), saveBtn = $("#consultaSaveBtn"), cancelBtn = $("#consultaCancelBtn");
  const searchBar = $("#consultaSearchBar");
  if (!renderEl || !editorEl) return;
  if (gmControls) gmControls.hidden = !isGM;
  if (roBadge) roBadge.hidden = isGM;
  if (consultaEditing && isGM) {
    renderEl.hidden = true; editorEl.hidden = false; editorEl.value = consultaMarkdown;
    if (searchBar) searchBar.hidden = true;
    if (editBtn) editBtn.hidden = true; if (saveBtn) saveBtn.hidden = false; if (cancelBtn) cancelBtn.hidden = false;
  } else {
    consultaEditing = false; renderEl.hidden = false; editorEl.hidden = true;
    if (searchBar) searchBar.hidden = false;
    renderEl.innerHTML = renderMarkdownLite(consultaMarkdown);
    applyConsultaFilter();
    if (editBtn) editBtn.hidden = !isGM; if (saveBtn) saveBtn.hidden = true; if (cancelBtn) cancelBtn.hidden = true;
  }
}
const consultaSearchInput = $("#consultaSearchInput");
if (consultaSearchInput) consultaSearchInput.addEventListener("input", () => { consultaSearchTerm = consultaSearchInput.value; applyConsultaFilter(); });
const consultaEditBtn = $("#consultaToggleEdit"), consultaSaveBtn = $("#consultaSaveBtn"), consultaCancelBtn = $("#consultaCancelBtn");
if (consultaEditBtn) consultaEditBtn.addEventListener("click", () => { if (!isGM) return; consultaEditing = true; renderConsulta(); });
if (consultaSaveBtn) consultaSaveBtn.addEventListener("click", async () => { if (!isGM) return; const editorEl = $("#consultaEditor"); await saveConsulta(editorEl ? editorEl.value : consultaMarkdown); consultaEditing = false; renderConsulta(); });
if (consultaCancelBtn) consultaCancelBtn.addEventListener("click", () => { consultaEditing = false; renderConsulta(); });

const ATTR_NAMES = { physical: "Físico", agility: "Agilidade", will: "Vontade" };
async function loadRolls() {
  try {
    if (inOwlbear && OBR.room?.getMetadata) { const meta = await OBR.room.getMetadata(); if (Array.isArray(meta?.[ROLLS_NAMESPACE])) rollHistory = meta[ROLLS_NAMESPACE]; }
    else { const raw = localStorage.getItem("demono-rolls"); if (raw) rollHistory = JSON.parse(raw); }
  } catch (e) { console.error(e); }
}
async function saveRolls() {
  try {
    localStorage.setItem("demono-rolls", JSON.stringify(rollHistory));
    if (inOwlbear && OBR.room?.setMetadata) await OBR.room.setMetadata({ [ROLLS_NAMESPACE]: rollHistory });
  } catch (e) { console.error(e); }
}
function getCurrentCharacterName() {
  if (isGM) return "Arauto do Caos";
  const active = isViewingSelf() ? character : mySlots[activeSlotIndex];
  return (active?.name && active.name.trim()) ? active.name.trim() : "Desgraçado";
}
function formatTime(ts) {
  try { return new Date(ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; }
}
function showDiceOverlay({ label, sides, finalDie, detail, isDamage }) {
  const overlay = $("#diceOverlay"), labelEl = $("#diceOverlayLabel"), shapeEl = $("#diceOverlayShape"), valueEl = $("#diceOverlayValue"), detailEl = $("#diceOverlayDetail");
  if (!overlay || !shapeEl || !valueEl) return;
  clearInterval(diceAnimTimer); clearTimeout(diceHideTimer);
  if (labelEl) labelEl.textContent = label;
  if (detailEl) detailEl.textContent = "Rolando...";
  shapeEl.classList.remove("rolling", "landed", "damage");
  if (isDamage) shapeEl.classList.add("damage");
  void shapeEl.offsetWidth;
  shapeEl.classList.add("rolling");
  overlay.hidden = false;
  let ticks = 0;
  diceAnimTimer = setInterval(() => {
    ticks++;
    valueEl.textContent = String(die(sides));
    if (ticks >= 10) {
      clearInterval(diceAnimTimer);
      valueEl.textContent = String(finalDie);
      shapeEl.classList.remove("rolling"); void shapeEl.offsetWidth; shapeEl.classList.add("landed");
      if (detailEl) detailEl.textContent = detail;
    }
  }, 55);
  diceHideTimer = setTimeout(() => { overlay.hidden = true; }, 3200);
}
async function recordRoll({ kind, formula, total, isDamage }) {
  const entry = {
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())),
    character: getCurrentCharacterName(), kind, formula, total, isDamage: Boolean(isDamage), time: Date.now()
  };
  rollHistory = [entry, ...rollHistory].slice(0, MAX_ROLL_HISTORY);
  if (viewingPlayerId === "rolls") renderRolls();
  await saveRolls();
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
  if (attrKey === "agility" && armorPenalty > 0) penPart += ` - 1 (arm. pesada RD 3+)`;
  const formula = `d20 (${rolled}) ${sign} ${Math.abs(mod)}${penPart} = ${fmtTotal}`;
  const label = `${getCurrentCharacterName()} — ${ATTR_NAMES[attrKey] || attrKey}`;
  showDiceOverlay({ label, sides: 20, finalDie: rolled, detail: formula, isDamage: false });
  recordRoll({ kind: ATTR_NAMES[attrKey] || attrKey, formula, total: fmtTotal, isDamage: false });
}
function rollDamage(sides, hand) {
  if (isReadOnly() || !character) return;
  const rolled = die(sides);
  const formula = `d${sides} = ${rolled}`;
  const kind = `Dano — ${hand}`;
  showDiceOverlay({ label: `${getCurrentCharacterName()} — ${kind}`, sides, finalDie: rolled, detail: formula, isDamage: true });
  recordRoll({ kind, formula, total: rolled, isDamage: true });
}
function renderRolls() {
  const list = $("#rollsList"), clearBtn = $("#clearRollsBtn"); if (!list) return;
  const gmDirect = $("#gmDirectDice");
  if (gmDirect) { gmDirect.hidden = false; gmDirect.querySelectorAll("button").forEach(btn => { btn.disabled = false; }); }
  if (clearBtn) clearBtn.hidden = !isGM || rollHistory.length === 0;
  if (!rollHistory.length) { list.innerHTML = `<div class="rolls-empty">Nenhuma rolagem registrada ainda.</div>`; return; }
  list.innerHTML = "";
  rollHistory.forEach(item => {
    const row = document.createElement("div"); row.className = "roll-entry" + (item.isDamage ? " damage" : "");
    const meta = document.createElement("div"); meta.className = "roll-meta";
    const charEl = document.createElement("span"); charEl.className = "roll-character"; charEl.textContent = item.character || "Desgraçado";
    const kindEl = document.createElement("span"); kindEl.className = "roll-kind"; kindEl.textContent = item.kind || "Rolagem";
    const timeEl = document.createElement("span"); timeEl.className = "roll-time"; timeEl.textContent = formatTime(item.time);
    meta.append(charEl, kindEl, timeEl);
    const formulaEl = document.createElement("div"); formulaEl.className = "roll-formula"; formulaEl.textContent = item.formula || "";
    const totalEl = document.createElement("div"); totalEl.className = "roll-total"; totalEl.textContent = String(item.total ?? "");
    row.append(meta, formulaEl, totalEl); list.append(row);
  });
}
$$("[data-roll-attr]").forEach(btn => btn.addEventListener("click", () => rollAttribute(btn.dataset.rollAttr)));
$$("[data-roll-direct]").forEach(btn => btn.addEventListener("click", () => {
  const sides = Number(btn.dataset.rollDirect);
  const rolled = die(sides);
  const formula = `d${sides} = ${rolled}`;
  const who = getCurrentCharacterName();
  showDiceOverlay({ label: `${who} — d${sides}`, sides, finalDie: rolled, detail: formula, isDamage: false });
  recordRoll({ kind: `Rolagem direta (d${sides})`, formula, total: rolled, isDamage: false });
}));
const diceOverlayEl = $("#diceOverlay");
if (diceOverlayEl) diceOverlayEl.addEventListener("click", () => { clearInterval(diceAnimTimer); clearTimeout(diceHideTimer); diceOverlayEl.hidden = true; });
const clearRollsBtn = $("#clearRollsBtn");
if (clearRollsBtn) clearRollsBtn.addEventListener("click", async () => {
  if (!isGM || !confirm("Limpar todo o histórico público de rolagens?")) return;
  rollHistory = []; renderRolls(); await saveRolls();
});

function createCreatureAttack() { return { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name: "" }; }
function createCreature() { return { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())), name: "", nd: "", blood: "", bloodMax: "", attacks: [createCreatureAttack()], description: "", collapsed: false }; }
function normalizeCreatures(raw) {
  if (!raw || typeof raw !== "object") return { hideRolls: false, items: [] };
  const items = Array.isArray(raw.items) ? raw.items.map(c => ({
    id: c?.id || String(Date.now() + Math.random()),
    name: typeof c?.name === "string" ? c.name : "",
    nd: c?.nd ?? "", blood: c?.blood ?? "", bloodMax: c?.bloodMax ?? "",
    attacks: Array.isArray(c?.attacks) && c.attacks.length ? c.attacks.map(a => ({ id: a?.id || String(Date.now() + Math.random()), name: typeof a?.name === "string" ? a.name : "" })) : [createCreatureAttack()],
    description: typeof c?.description === "string" ? c.description : "",
    collapsed: Boolean(c?.collapsed)
  })) : [];
  return { hideRolls: Boolean(raw.hideRolls), items };
}
function scheduleSaveCreatures() { clearTimeout(creaturesSaveTimer); creaturesSaveTimer = setTimeout(saveCreatures, 250); }
async function saveCreatures() {
  try {
    saveGmSessionBackup();
    localStorage.setItem("demono-creatures", JSON.stringify(creaturesState));
    if (inOwlbear) await OBR.player.setMetadata({ [CREATURES_NAMESPACE]: creaturesState });
  } catch (e) { console.error(e); }
}
async function loadCreatures() {
  try {
    const localRaw = localStorage.getItem("demono-creatures");
    if (inOwlbear) {
      const meta = await OBR.player.getMetadata();
      let raw = meta?.[CREATURES_NAMESPACE];
      if (!raw && localRaw) {
        raw = JSON.parse(localRaw);
        await OBR.player.setMetadata({ [CREATURES_NAMESPACE]: normalizeCreatures(raw) });
      }
      creaturesState = normalizeCreatures(raw);
    } else {
      creaturesState = normalizeCreatures(localRaw ? JSON.parse(localRaw) : null);
    }
  } catch (e) { console.error(e); creaturesState = { hideRolls: false, items: [] }; }
}
function rollCreatureAttack(creature, attack, sides) {
  const rolled = die(sides);
  const creatureName = (creature.name && creature.name.trim()) ? creature.name.trim() : "Criatura";
  const attackName = (attack.name && attack.name.trim()) ? attack.name.trim() : "Ataque";
  const formula = `d${sides} = ${rolled}`;
  showDiceOverlay({ label: `${creatureName} — ${attackName}${creaturesState.hideRolls ? " (Oculta)" : ""}`, sides, finalDie: rolled, detail: formula, isDamage: true });
  if (!creaturesState.hideRolls) recordRoll({ kind: `Criatura — ${attackName}`, formula, total: rolled, isDamage: true });
}
function renderCreatures() {
  const list = $("#creaturesList"), toggle = $("#hideCreatureRollsToggle");
  if (toggle) toggle.checked = Boolean(creaturesState.hideRolls);
  if (!list) return;
  list.innerHTML = "";
  if (!creaturesState.items.length) { list.innerHTML = `<div class="creatures-empty">Nenhuma criatura cadastrada. Clique em "+ Nova criatura" para começar.</div>`; return; }
  creaturesState.items.forEach((creature, cIdx) => {
    const card = document.createElement("div"); card.className = "creature-card" + (creature.collapsed ? " collapsed" : "");
    const header = document.createElement("div"); header.className = "creature-header";
    const orderBtns = document.createElement("div"); orderBtns.className = "creature-order-btns";
    const upBtn = document.createElement("button"); upBtn.type = "button"; upBtn.className = "creature-icon-btn"; upBtn.textContent = "▲"; upBtn.disabled = cIdx === 0;
    upBtn.addEventListener("click", () => { if (cIdx === 0) return; const arr = creaturesState.items; [arr[cIdx - 1], arr[cIdx]] = [arr[cIdx], arr[cIdx - 1]]; renderCreatures(); scheduleSaveCreatures(); });
    const downBtn = document.createElement("button"); downBtn.type = "button"; downBtn.className = "creature-icon-btn"; downBtn.textContent = "▼"; downBtn.disabled = cIdx === creaturesState.items.length - 1;
    downBtn.addEventListener("click", () => { const arr = creaturesState.items; if (cIdx >= arr.length - 1) return; [arr[cIdx + 1], arr[cIdx]] = [arr[cIdx], arr[cIdx + 1]]; renderCreatures(); scheduleSaveCreatures(); });
    orderBtns.append(upBtn, downBtn);
    const nameInput = document.createElement("input"); nameInput.type = "text"; nameInput.placeholder = "Nome da criatura"; nameInput.value = creature.name;
    nameInput.addEventListener("input", () => { creature.name = nameInput.value; scheduleSaveCreatures(); });
    const headerActions = document.createElement("div"); headerActions.className = "creature-header-actions";
    const collapseBtn = document.createElement("button"); collapseBtn.type = "button"; collapseBtn.className = "creature-collapse-btn"; collapseBtn.textContent = creature.collapsed ? "+" : "−";
    collapseBtn.addEventListener("click", () => { creature.collapsed = !creature.collapsed; renderCreatures(); scheduleSaveCreatures(); });
    const removeBtn = document.createElement("button"); removeBtn.type = "button"; removeBtn.className = "creature-remove-btn"; removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => { if (!confirm("Remover esta criatura?")) return; creaturesState.items = creaturesState.items.filter(c => c.id !== creature.id); renderCreatures(); scheduleSaveCreatures(); });
    headerActions.append(collapseBtn, removeBtn);
    header.append(orderBtns, nameInput, headerActions);
    const body = document.createElement("div"); body.className = "creature-body";
    const statsRow = document.createElement("div"); statsRow.className = "creature-stats-row";
    const ndWrap = document.createElement("div"); ndWrap.className = "creature-inline-stat";
    const ndLabel = document.createElement("span"); ndLabel.className = "creature-inline-label"; ndLabel.textContent = "ND";
    const ndInput = document.createElement("input"); ndInput.type = "number"; ndInput.className = "creature-nd-input"; ndInput.placeholder = "0"; ndInput.value = creature.nd;
    ndInput.addEventListener("input", () => { creature.nd = ndInput.value; scheduleSaveCreatures(); });
    ndWrap.append(ndLabel, ndInput);
    const bloodWrapStat = document.createElement("div"); bloodWrapStat.className = "creature-inline-stat";
    const bloodLabel = document.createElement("span"); bloodLabel.className = "creature-inline-label"; bloodLabel.textContent = "Sangue";
    const bloodWrap = document.createElement("div"); bloodWrap.className = "creature-blood-inputs";
    const bloodCur = document.createElement("input"); bloodCur.type = "number"; bloodCur.min = "0"; bloodCur.placeholder = "0"; bloodCur.value = creature.blood;
    bloodCur.addEventListener("input", () => { creature.blood = bloodCur.value; scheduleSaveCreatures(); });
    const slash = document.createElement("span"); slash.className = "blood-slash"; slash.textContent = "/";
    const bloodMax = document.createElement("input"); bloodMax.type = "number"; bloodMax.min = "0"; bloodMax.placeholder = "0"; bloodMax.value = creature.bloodMax;
    bloodMax.addEventListener("input", () => { creature.bloodMax = bloodMax.value; scheduleSaveCreatures(); });
    bloodWrap.append(bloodCur, slash, bloodMax); bloodWrapStat.append(bloodLabel, bloodWrap);
    statsRow.append(ndWrap, bloodWrapStat);
    const attacksBlock = document.createElement("div"); attacksBlock.className = "creature-attacks-block";
    creature.attacks.forEach((attack, idx) => {
      const aRow = document.createElement("div"); aRow.className = "creature-attack-row";
      const numEl = document.createElement("span"); numEl.className = "creature-attack-num"; numEl.textContent = String(idx + 1).padStart(2, "0");
      const aInput = document.createElement("input"); aInput.type = "text"; aInput.placeholder = `Ataque ${idx + 1}`; aInput.value = attack.name;
      aInput.addEventListener("input", () => { attack.name = aInput.value; scheduleSaveCreatures(); });
      const diceGroup = document.createElement("div"); diceGroup.className = "creature-attack-dice";
      [2, 4, 6, 8, 10, 12, 20].forEach(sides => {
        const dBtn = document.createElement("button"); dBtn.type = "button"; dBtn.className = "dice-btn dmg-btn"; dBtn.textContent = `d${sides}`;
        dBtn.addEventListener("click", () => rollCreatureAttack(creature, attack, sides));
        diceGroup.append(dBtn);
      });
      aRow.append(numEl, aInput, diceGroup);
      if (creature.attacks.length > 1) {
        const aRemove = document.createElement("button"); aRemove.type = "button"; aRemove.className = "creature-attack-remove"; aRemove.textContent = "×";
        aRemove.addEventListener("click", () => { creature.attacks = creature.attacks.filter(a => a.id !== attack.id); renderCreatures(); scheduleSaveCreatures(); });
        aRow.append(aRemove);
      }
      attacksBlock.append(aRow);
    });
    const addAttackRow = document.createElement("div"); addAttackRow.className = "creature-add-attack-row";
    const addAttackBtn = document.createElement("button"); addAttackBtn.type = "button"; addAttackBtn.className = "small-button"; addAttackBtn.textContent = "+ Adicionar ataque";
    addAttackBtn.addEventListener("click", () => { creature.attacks.push(createCreatureAttack()); renderCreatures(); scheduleSaveCreatures(); });
    addAttackRow.append(addAttackBtn); attacksBlock.append(addAttackRow);
    const descArea = document.createElement("textarea"); descArea.className = "creature-desc-area"; descArea.rows = 2; descArea.placeholder = "Comportamento, habilidades, notas..."; descArea.value = creature.description;
    descArea.addEventListener("input", () => { creature.description = descArea.value; scheduleSaveCreatures(); });
    body.append(statsRow, attacksBlock, descArea);
    card.append(header, body);
    list.append(card);
  });
}
const addCreatureBtn = $("#addCreatureBtn");
if (addCreatureBtn) addCreatureBtn.addEventListener("click", () => { creaturesState.items.push(createCreature()); renderCreatures(); scheduleSaveCreatures(); });
const hideCreatureRollsToggle = $("#hideCreatureRollsToggle");
if (hideCreatureRollsToggle) hideCreatureRollsToggle.addEventListener("change", () => { creaturesState.hideRolls = hideCreatureRollsToggle.checked; scheduleSaveCreatures(); });