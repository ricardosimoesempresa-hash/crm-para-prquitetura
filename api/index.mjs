var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/serverApp.ts
import express from "express";
import dotenv from "dotenv";

// src/lib/firebase-admin.ts
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

// firebase-applet-config.json
var firebase_applet_config_default = {
  projectId: "strange-iterator-w4cnq",
  appId: "1:714510592314:web:415c00b025dfec9e2d4803",
  apiKey: "AIzaSyA74zrlHx0j9yfGD6tjWwkfd4NWbukA1Hc",
  authDomain: "strange-iterator-w4cnq.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-studiovrticearqu-cd26d404-f592-449f-9c7a-8892e2d0de09",
  storageBucket: "strange-iterator-w4cnq.firebasestorage.app",
  messagingSenderId: "714510592314",
  measurementId: "",
  oAuthClientId: "714510592314-c1r1v26bkum6l0tru2n8vc91234u5v3o.apps.googleusercontent.com",
  recaptchaSiteKey: ""
};

// src/lib/firebase-admin.ts
if (!getApps().length) {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (serviceAccountJson) {
    const parsed = JSON.parse(serviceAccountJson);
    initializeApp({
      credential: cert(parsed),
      projectId: parsed.project_id || process.env.FIREBASE_PROJECT_ID || firebase_applet_config_default.projectId
    });
  } else if (clientEmail && privateKey) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID || firebase_applet_config_default.projectId,
        clientEmail,
        privateKey: privateKey.replace(/\\n/g, "\n")
      }),
      projectId: process.env.FIREBASE_PROJECT_ID || firebase_applet_config_default.projectId
    });
  } else {
    initializeApp({
      projectId: firebase_applet_config_default.projectId
    });
  }
}
var adminAuth = getAuth();

// src/db/repository.ts
import { asc, desc, eq, sql } from "drizzle-orm";

// src/db/index.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  documentosCliente: () => documentosCliente,
  entregaveisEscritorio: () => entregaveisEscritorio,
  equipeAutorizada: () => equipeAutorizada,
  etapasTecnicas: () => etapasTecnicas,
  exigenciasComuniqueSe: () => exigenciasComuniqueSe,
  historicoJuridico: () => historicoJuridico,
  leads: () => leads,
  projetos: () => projetos,
  protocolosOrgaos: () => protocolosOrgaos,
  trilhaLegal: () => trilhaLegal,
  usuarios: () => usuarios
});
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp
} from "drizzle-orm/pg-core";
var equipeAutorizada = pgTable("equipe_autorizada", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  nomeCompleto: text("nome_completo").notNull(),
  registroCau: text("registro_cau"),
  perfil: text("perfil").notNull().default("arquiteto"),
  // 'admin' | 'arquiteto'
  ativo: boolean("ativo").notNull().default(true),
  criadoEm: timestamp("criado_em").defaultNow().notNull()
});
var usuarios = pgTable("usuarios", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull().unique(),
  nome: text("nome").notNull(),
  tipoConta: text("tipo_conta").notNull().default("cliente"),
  // 'admin' | 'arquiteto' | 'cliente'
  aceitouLgpdEm: timestamp("aceitou_lgpd_em"),
  criadoEm: timestamp("criado_em").defaultNow().notNull()
});
var leads = pgTable("leads", {
  id: text("id").primaryKey(),
  demandType: text("demand_type").notNull(),
  cityNeighborhood: text("city_neighborhood").notNull(),
  propertyType: text("property_type").notNull(),
  inCondominium: boolean("in_condominium").notNull().default(false),
  condominiumName: text("condominium_name"),
  docsInHand: jsonb("docs_in_hand").$type().notNull().default([]),
  attachedFiles: jsonb("attached_files").$type().notNull().default([]),
  estimatedAreaM2: integer("estimated_area_m2").notNull(),
  investmentRange: text("investment_range").notNull(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientWhatsApp: text("client_whatsapp").notNull(),
  status: text("status").notNull().default("Novo Briefing"),
  // 'Novo Briefing' | 'Em Viabilidade' | 'Convertido'
  viability: jsonb("viability").$type().notNull(),
  convertedProjectId: text("converted_project_id"),
  aceitouLgpd: boolean("aceitou_lgpd").notNull().default(true),
  createdAt: text("created_at").notNull(),
  criadoEm: timestamp("criado_em").defaultNow().notNull()
});
var projetos = pgTable("projetos", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone").notNull(),
  typology: text("typology").notNull(),
  areaM2: integer("area_m2").notNull(),
  address: text("address").notNull(),
  cityNeighborhood: text("city_neighborhood").notNull(),
  iptuNumber: text("iptu_number").notNull(),
  matriculaNumber: text("matricula_number").notNull(),
  inCondominium: boolean("in_condominium").notNull().default(false),
  condominiumName: text("condominium_name"),
  rrtPrincipal: text("rrt_principal").notNull(),
  officeDays: integer("office_days").notNull().default(0),
  clientDays: integer("client_days").notNull().default(0),
  publicOrganDays: integer("public_organ_days").notNull().default(0),
  createdAt: text("created_at").notNull(),
  criadoEm: timestamp("criado_em").defaultNow().notNull()
});
var etapasTecnicas = pgTable("etapas_tecnicas", {
  id: serial("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  ordem: integer("ordem").notNull(),
  key: text("key").notNull(),
  label: text("label").notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("N\xE3o Iniciada"),
  version: integer("version").notNull().default(0),
  deliverableName: text("deliverable_name"),
  updatedAt: text("updated_at").notNull(),
  approvedAt: text("approved_at"),
  clientComment: text("client_comment")
});
var trilhaLegal = pgTable("trilha_legal", {
  id: serial("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  organKey: text("organ_key").notNull(),
  organName: text("organ_name").notNull(),
  scopeLabel: text("scope_label").notNull(),
  status: text("status").notNull().default("Pendente"),
  protocolNumber: text("protocol_number"),
  daysElapsed: integer("days_elapsed"),
  notes: text("notes")
});
var documentosCliente = pgTable("documentos_cliente", {
  id: text("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  helperText: text("helper_text").notNull(),
  status: text("status").notNull().default("Pendente"),
  fileName: text("file_name"),
  uploadedAt: text("uploaded_at"),
  rejectionReason: text("rejection_reason")
});
var entregaveisEscritorio = pgTable("entregaveis_escritorio", {
  id: text("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  stageKey: text("stage_key"),
  version: integer("version").notNull().default(1),
  fileName: text("file_name").notNull(),
  rrtNumber: text("rrt_number"),
  uploadedAt: text("uploaded_at").notNull(),
  author: text("author").notNull(),
  isFinalDossier: boolean("is_final_dossier").notNull().default(false)
});
var protocolosOrgaos = pgTable("protocolos_orgaos", {
  id: text("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  organ: text("organ").notNull(),
  protocolNumber: text("protocol_number").notNull(),
  submittedAt: text("submitted_at").notNull(),
  daysElapsed: integer("days_elapsed").notNull().default(0),
  status: text("status").notNull().default("Em An\xE1lise")
});
var exigenciasComuniqueSe = pgTable("exigencias_comunique_se", {
  id: text("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  organ: text("organ").notNull(),
  description: text("description").notNull(),
  deadlineDays: integer("deadline_days").notNull(),
  requiresClientAction: boolean("requires_client_action").notNull().default(false),
  status: text("status").notNull().default("Ativo"),
  createdAt: text("created_at").notNull(),
  respondedAt: text("responded_at")
});
var historicoJuridico = pgTable("historico_juridico", {
  id: text("id").primaryKey(),
  projetoId: text("projeto_id").notNull().references(() => projetos.id, { onDelete: "cascade" }),
  timestamp: text("timestamp").notNull(),
  actor: text("actor").notNull(),
  actorRole: text("actor_role").notNull(),
  category: text("category").notNull(),
  action: text("action").notNull(),
  details: text("details").notNull(),
  ipAddress: text("ip_address").notNull(),
  criadoEm: timestamp("criado_em").defaultNow().notNull()
});

// src/db/index.ts
var createPool = () => {
  if (!global._postgresPool) {
    const sqlPort = process.env.SQL_PORT ? Number(process.env.SQL_PORT) : void 0;
    const useSsl = process.env.SQL_SSL === "true";
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      ...sqlPort ? { port: sqlPort } : {},
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      ...useSsl ? { ssl: { rejectUnauthorized: false } } : {},
      max: 10,
      idleTimeoutMillis: 3e4,
      connectionTimeoutMillis: 15e3
    });
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle SQL pool client:", err);
    });
  }
  return global._postgresPool;
};
var pool = createPool();
var db = drizzle(pool, { schema: schema_exports });

// src/data/initialData.ts
var INITIAL_LEADS = [
  {
    id: "lead-101",
    demandType: "Constru\xE7\xE3o Nova",
    cityNeighborhood: "Barueri / Tambor\xE9 10",
    propertyType: "Terreno",
    inCondominium: true,
    condominiumName: "Residencial Tambor\xE9 10",
    docsInHand: ["Matr\xEDcula do Im\xF3vel", "Carn\xEA de IPTU"],
    attachedFiles: ["Matricula_Tambore10_Lote22.pdf", "IPTU_2026_Barueri.pdf"],
    estimatedAreaM2: 460,
    investmentRange: "R$ 1,5 mi a R$ 4 mi",
    clientName: "Carlos Eduardo Braga",
    clientEmail: "carlos.braga@bragacapital.com.br",
    clientWhatsApp: "(11) 98412-7730",
    status: "Em Viabilidade",
    createdAt: "03/12/2026 14:20",
    viability: {
      zoning: "ZR-1 / Regimento Interno Tambor\xE9 10",
      occupancyRate: "50% (M\xE1x. 275 m\xB2 proje\xE7\xE3o t\xE9rrea)",
      far: "1.0 (At\xE9 550 m\xB2 comput\xE1veis)",
      setbacks: "Frontal 4,0m | Laterais 1,5m ambos os lados | Fundo 3,0m",
      summary: "Lote plano com frente norte. Vi\xE1vel para resid\xEAncia em 2 pavimentos com subsolo t\xE9cnico fora do coeficiente."
    }
  },
  {
    id: "lead-102",
    demandType: "Reforma Comercial",
    cityNeighborhood: "Campinas / Cambu\xED",
    propertyType: "Sala Comercial",
    inCondominium: false,
    docsInHand: ["Carn\xEA de IPTU", "Levantamento Topogr\xE1fico"],
    attachedFiles: ["Planta_Base_Edificio_Cambui.pdf"],
    estimatedAreaM2: 210,
    investmentRange: "R$ 500 mil a R$ 1,5 mi",
    clientName: "Dra. Helena Vasconcelos",
    clientEmail: "helena@dermacambui.med.br",
    clientWhatsApp: "(19) 99204-1188",
    status: "Novo Briefing",
    createdAt: "05/12/2026 10:05",
    viability: {
      zoning: "",
      occupancyRate: "",
      far: "",
      setbacks: "",
      summary: ""
    }
  }
];
var INITIAL_PROJECTS = [
  {
    id: "proj-alphaville",
    name: "Resid\xEAncia Alpha Ville",
    clientName: "Mariana Costa",
    clientEmail: "mariana.costa@uol.com.br",
    clientPhone: "(11) 99741-5520",
    typology: "Constru\xE7\xE3o Nova \xB7 Residencial",
    areaM2: 420,
    address: "Alameda das Ac\xE1cias, Quadra G, Lote 14",
    cityNeighborhood: "Santana de Parna\xEDba / Alphaville Residencial 2",
    iptuNumber: "24152.31.42.0014.00.000",
    matriculaNumber: "Matr\xEDcula n\xBA 84.319 \u2014 1\xBA CRI Barueri",
    inCondominium: true,
    condominiumName: "Alphaville Residencial 2",
    rrtPrincipal: "RRT CAU n\xBA 14902118",
    responsibilityDays: {
      office: 16,
      client: 11,
      publicOrgan: 14
    },
    technicalStages: [
      {
        key: "levantamento",
        label: "Levantamento & Briefing",
        description: "Confer\xEAncia topogr\xE1fica, curvas de n\xEDvel e diretrizes do lote.",
        status: "Aprovada",
        version: 1,
        deliverableName: "Levantamento_Planialtimetrico_v1.pdf",
        updatedAt: "12/11/2026",
        approvedAt: "14/11/2026 16:40"
      },
      {
        key: "estudo_preliminar",
        label: "Estudo Preliminar",
        description: "Implanta\xE7\xE3o, plantas baixas humanizadas, volumetria 3D e quadro de \xE1reas.",
        status: "Aguardando Aprova\xE7\xE3o",
        version: 2,
        deliverableName: "Estudo_Preliminar_v2.pdf",
        updatedAt: "04/12/2026"
      },
      {
        key: "anteprojeto",
        label: "Anteprojeto",
        description: "Compatibiliza\xE7\xE3o arquitet\xF4nica com estrutura e luminot\xE9cnica.",
        status: "N\xE3o Iniciada",
        version: 0,
        updatedAt: "\u2014"
      },
      {
        key: "projeto_legal",
        label: "Projeto Legal",
        description: "Prancha padr\xE3o prefeitura e condom\xEDnio com carimbo t\xE9cnico completo.",
        status: "N\xE3o Iniciada",
        version: 0,
        updatedAt: "\u2014"
      },
      {
        key: "executivo",
        label: "Projeto Executivo",
        description: "Detalhamento construtivo, pagina\xE7\xE3o, esquadrias e memorial quantitativo.",
        status: "N\xE3o Iniciada",
        version: 0,
        updatedAt: "\u2014"
      }
    ],
    legalTracks: [
      {
        organKey: "condominio",
        organName: "Condom\xEDnio Alphaville 2",
        scopeLabel: "An\xE1lise Pr\xE9via de Diretrizes",
        status: "Em An\xE1lise",
        protocolNumber: "COND-2026.884",
        daysElapsed: 14,
        notes: "Verifica\xE7\xE3o de recuo de 4m e altura de muro lateral."
      },
      {
        organKey: "prefeitura",
        organName: "Prefeitura de Santana de Parna\xEDba",
        scopeLabel: "Alvar\xE1 de Constru\xE7\xE3o Residencial",
        status: "Pendente",
        notes: "Aguarda anu\xEAncia do condom\xEDnio e Matr\xEDcula atualizada."
      },
      {
        organKey: "bombeiros",
        organName: "Corpo de Bombeiros",
        scopeLabel: "Residencial Unifamiliar (Isento PT)",
        status: "N\xE3o Aplic\xE1vel"
      },
      {
        organKey: "visa",
        organName: "Vigil\xE2ncia Sanit\xE1ria",
        scopeLabel: "N\xE3o aplic\xE1vel ao uso residencial",
        status: "N\xE3o Aplic\xE1vel"
      }
    ],
    clientDocuments: [
      {
        id: "doc-av-1",
        title: "Matr\xEDcula Atualizada do Im\xF3vel",
        helperText: "Certid\xE3o de inteiro teor obtida no Cart\xF3rio de Registro de Im\xF3veis (emitida h\xE1 menos de 30 dias).",
        status: "Pendente"
      },
      {
        id: "doc-av-2",
        title: "Carn\xEA de IPTU 2026 (Capa e Folha de Dados)",
        helperText: "P\xE1ginas iniciais do carn\xEA de IPTU contendo inscri\xE7\xE3o cadastral e metragem do lote.",
        status: "Validado",
        fileName: "IPTU_2026_QuadraG_Lote14.pdf",
        uploadedAt: "10/11/2026 09:15"
      },
      {
        id: "doc-av-3",
        title: "RG e CPF dos Propriet\xE1rios",
        helperText: "Documento de identifica\xE7\xE3o com foto dos titulares constantes na matr\xEDcula.",
        status: "Validado",
        fileName: "CNH_Mariana_Costa.pdf",
        uploadedAt: "10/11/2026 09:18"
      },
      {
        id: "doc-av-4",
        title: "Levantamento Topogr\xE1fico Planialtim\xE9trico",
        helperText: "Arquivo DWG e PDF assinado por agrimensor com curvas de n\xEDvel e \xE1rvores.",
        status: "Validado",
        fileName: "Topografia_Lote14_ART.pdf",
        uploadedAt: "11/11/2026 17:42"
      }
    ],
    deliverables: [
      {
        id: "del-av-1",
        title: "RRT de Levantamento e Estudo Preliminar",
        category: "RRT / CAU",
        stageKey: "levantamento",
        version: 1,
        fileName: "RRT_14902118_AlphaVille.pdf",
        rrtNumber: "14902118",
        uploadedAt: "12/11/2026 11:10",
        author: "Arq. Beatriz Nogueira (CAU A94821-0)"
      },
      {
        id: "del-av-2",
        title: "Estudo Preliminar \u2014 Revis\xE3o com Ajuste de Garagem",
        category: "Prancha T\xE9cnica",
        stageKey: "estudo_preliminar",
        version: 2,
        fileName: "Estudo_Preliminar_v2.pdf",
        uploadedAt: "04/12/2026 15:30",
        author: "Arq. Beatriz Nogueira (CAU A94821-0)"
      }
    ],
    protocols: [
      {
        id: "prot-av-1",
        organ: "Associa\xE7\xE3o Alphaville Residencial 2",
        protocolNumber: "COND-2026.884",
        submittedAt: "21/11/2026",
        daysElapsed: 14,
        status: "Em An\xE1lise"
      }
    ],
    comuniqueSes: [],
    auditLog: [
      {
        id: "log-av-1",
        timestamp: "10/11/2026 09:15:22",
        actor: "Mariana Costa",
        actorRole: "Cliente",
        category: "Documento",
        action: "Envio de Carn\xEA de IPTU 2026",
        details: "Arquivo IPTU_2026_QuadraG_Lote14.pdf anexado pelo Portal do Cliente.",
        ipAddress: "189.104.22.87"
      },
      {
        id: "log-av-2",
        timestamp: "14/11/2026 16:40:09",
        actor: "Mariana Costa",
        actorRole: "Cliente",
        category: "Aprova\xE7\xE3o Formal",
        action: "Aprova\xE7\xE3o Formal: Levantamento & Briefing (v1)",
        details: "Aceite jur\xEDdico registrado via Portal do Cliente. Liberado Estudo Preliminar.",
        ipAddress: "189.104.22.87"
      },
      {
        id: "log-av-3",
        timestamp: "21/11/2026 10:05:41",
        actor: "Arq. Beatriz Nogueira",
        actorRole: "Arquiteto",
        category: "\xD3rg\xE3o P\xFAblico",
        action: "Protocolo em Condom\xEDnio registrado",
        details: "Protocolo COND-2026.884 aberto junto \xE0 diretoria t\xE9cnica do Alphaville 2.",
        ipAddress: "200.148.12.44"
      },
      {
        id: "log-av-4",
        timestamp: "04/12/2026 15:32:18",
        actor: "Arq. Beatriz Nogueira",
        actorRole: "Arquiteto",
        category: "Documento",
        action: "Nova vers\xE3o enviada: Estudo_Preliminar_v2.pdf",
        details: "Solicitada aprova\xE7\xE3o formal do cliente para Estudo Preliminar v2.",
        ipAddress: "200.148.12.44"
      }
    ],
    createdAt: "09/11/2026"
  },
  {
    id: "proj-odontoprime",
    name: "Cl\xEDnica OdontoPrime",
    clientName: "Dr. Ricardo Mendes",
    clientEmail: "ricardo@odontoprime.com.br",
    clientPhone: "(11) 98119-3300",
    typology: "Reforma Comercial \xB7 Sa\xFAde",
    areaM2: 340,
    address: "Av. Rouxinol, 1041 \u2014 Conjuntos 31 e 32",
    cityNeighborhood: "S\xE3o Paulo / Moema",
    iptuNumber: "041.112.0089-4",
    matriculaNumber: "Matr\xEDcula n\xBA 112.904 \u2014 14\xBA CRI Capital",
    inCondominium: true,
    condominiumName: "Edif\xEDcio Corporate Rouxinol",
    rrtPrincipal: "RRT CAU n\xBA 14955302",
    responsibilityDays: {
      office: 14,
      client: 5,
      publicOrgan: 29
    },
    technicalStages: [
      {
        key: "levantamento",
        label: "Levantamento & Briefing",
        description: "Medi\xE7\xE3o as-built e mapeamento de prumadas hidr\xE1ulicas e el\xE9tricas.",
        status: "Aprovada",
        version: 1,
        deliverableName: "AsBuilt_OdontoPrime_v1.pdf",
        updatedAt: "18/10/2026",
        approvedAt: "19/10/2026 11:20"
      },
      {
        key: "estudo_preliminar",
        label: "Estudo Preliminar",
        description: "Layout dos 6 consult\xF3rios, CME, raio-X e recep\xE7\xE3o acess\xEDvel.",
        status: "Aprovada",
        version: 2,
        deliverableName: "Estudo_OdontoPrime_v2.pdf",
        updatedAt: "26/10/2026",
        approvedAt: "27/10/2026 14:05"
      },
      {
        key: "anteprojeto",
        label: "Anteprojeto",
        description: "Compatibiliza\xE7\xE3o de ar-condicionado VRF, gases e el\xE9trica m\xE9dica.",
        status: "Aprovada",
        version: 1,
        deliverableName: "Anteprojeto_OdontoPrime_v1.pdf",
        updatedAt: "03/11/2026",
        approvedAt: "04/11/2026 18:10"
      },
      {
        key: "projeto_legal",
        label: "Projeto Legal",
        description: "Prancha unificada Prefeitura + LTA Vigil\xE2ncia Sanit\xE1ria (COVISA).",
        status: "Em Andamento",
        version: 3,
        deliverableName: "Projeto_Legal_OdontoPrime_v3.pdf",
        updatedAt: "01/12/2026"
      },
      {
        key: "executivo",
        label: "Projeto Executivo",
        description: "Detalhamento completo de marcenaria cl\xEDnica, revestimentos lav\xE1veis e forros.",
        status: "N\xE3o Iniciada",
        version: 0,
        updatedAt: "\u2014"
      }
    ],
    legalTracks: [
      {
        organKey: "condominio",
        organName: "Edif\xEDcio Corporate Rouxinol",
        scopeLabel: "Autoriza\xE7\xE3o de Reforma (NBR 16280)",
        status: "Aprovado",
        protocolNumber: "NBR16280-2026/19",
        daysElapsed: 6
      },
      {
        organKey: "prefeitura",
        organName: "Prefeitura de S\xE3o Paulo (SMUL)",
        scopeLabel: "Alvar\xE1 de Reforma Comercial",
        status: "Comunique-se",
        protocolNumber: "2026.04819-2",
        daysElapsed: 18,
        notes: "Comunique-se ativo para comprova\xE7\xE3o de vaga PCD e c\xE1lculo de lota\xE7\xE3o."
      },
      {
        organKey: "bombeiros",
        organName: "Corpo de Bombeiros (CBPMESP)",
        scopeLabel: "CLCB \u2014 Certificado de Licen\xE7a",
        status: "Aprovado",
        protocolNumber: "CLCB-882910/2026",
        daysElapsed: 9
      },
      {
        organKey: "visa",
        organName: "Vigil\xE2ncia Sanit\xE1ria (COVISA)",
        scopeLabel: "LTA \u2014 Laudo T\xE9cnico de Avalia\xE7\xE3o",
        status: "Em An\xE1lise na Prefeitura",
        protocolNumber: "COVISA-2026.7741-0",
        daysElapsed: 15,
        notes: "Aguardando parecer sanit\xE1rio da CME e sala de raio-X periapical."
      }
    ],
    clientDocuments: [
      {
        id: "doc-op-1",
        title: "Matr\xEDcula Atualizada do Im\xF3vel",
        helperText: "Certid\xE3o de inteiro teor emitida pelo 14\xBA CRI de S\xE3o Paulo.",
        status: "Validado",
        fileName: "Matricula_112904_Atualizada.pdf",
        uploadedAt: "16/10/2026 10:02"
      },
      {
        id: "doc-op-2",
        title: "Contrato Social e CNPJ da Cl\xEDnica",
        helperText: "\xDAltima altera\xE7\xE3o contratual consolidada para emiss\xE3o de LTA na VISA.",
        status: "Validado",
        fileName: "Contrato_Social_OdontoPrime.pdf",
        uploadedAt: "16/10/2026 10:05"
      },
      {
        id: "doc-op-3",
        title: "Laudo de Blindagem Radiol\xF3gica (Raio-X)",
        helperText: "Memorial assinado por f\xEDsico m\xE9dico para a sala de imagem panor\xE2mica.",
        status: "Validado",
        fileName: "Laudo_Radiologico_Sala04.pdf",
        uploadedAt: "19/11/2026 14:40"
      }
    ],
    deliverables: [
      {
        id: "del-op-1",
        title: "RRT Projeto Legal e LTA Sanit\xE1rio",
        category: "RRT / CAU",
        stageKey: "projeto_legal",
        version: 1,
        fileName: "RRT_14955302_OdontoPrime.pdf",
        rrtNumber: "14955302",
        uploadedAt: "08/11/2026 09:30",
        author: "Arq. Rafael Alencar (CAU A71209-4)"
      },
      {
        id: "del-op-2",
        title: "Projeto Legal Unificado (SMUL + COVISA)",
        category: "Prancha T\xE9cnica",
        stageKey: "projeto_legal",
        version: 3,
        fileName: "Projeto_Legal_OdontoPrime_v3.pdf",
        uploadedAt: "01/12/2026 17:15",
        author: "Arq. Rafael Alencar (CAU A71209-4)"
      }
    ],
    protocols: [
      {
        id: "prot-op-1",
        organ: "Prefeitura SP (Portal Licenciamento)",
        protocolNumber: "2026.04819-2",
        submittedAt: "17/11/2026",
        daysElapsed: 18,
        status: "Comunique-se"
      },
      {
        id: "prot-op-2",
        organ: "COVISA \u2014 Vigil\xE2ncia Sanit\xE1ria",
        protocolNumber: "COVISA-2026.7741-0",
        submittedAt: "20/11/2026",
        daysElapsed: 15,
        status: "Em An\xE1lise"
      },
      {
        id: "prot-op-3",
        organ: "Corpo de Bombeiros (Via F\xE1cil)",
        protocolNumber: "CLCB-882910/2026",
        submittedAt: "09/11/2026",
        daysElapsed: 9,
        status: "Deferido"
      }
    ],
    comuniqueSes: [
      {
        id: "com-op-1",
        organ: "Prefeitura SP (SMUL)",
        description: "Apresentar quadro de c\xE1lculo de lota\xE7\xE3o detalhado conforme COE 2017 e declara\xE7\xE3o de anu\xEAncia do condom\xEDnio para vaga PCD exclusiva no subsolo.",
        deadlineDays: 4,
        requiresClientAction: true,
        status: "Ativo",
        createdAt: "01/12/2026"
      }
    ],
    auditLog: [
      {
        id: "log-op-1",
        timestamp: "27/10/2026 14:05:11",
        actor: "Dr. Ricardo Mendes",
        actorRole: "Cliente",
        category: "Aprova\xE7\xE3o Formal",
        action: "Aprova\xE7\xE3o Formal: Estudo Preliminar (v2)",
        details: "Aprovado layout com 6 cadeiras odontol\xF3gicas e sala de esteriliza\xE7\xE3o.",
        ipAddress: "177.84.190.12"
      },
      {
        id: "log-op-2",
        timestamp: "17/11/2026 11:48:00",
        actor: "Arq. Rafael Alencar",
        actorRole: "Arquiteto",
        category: "\xD3rg\xE3o P\xFAblico",
        action: "Protocolo Prefeitura SP n\xBA 2026.04819-2",
        details: "Processo autuado eletronicamente no Portal de Licenciamento.",
        ipAddress: "200.148.12.44"
      },
      {
        id: "log-op-3",
        timestamp: "01/12/2026 08:30:19",
        actor: "Sistema Integrado",
        actorRole: "Sistema",
        category: "\xD3rg\xE3o P\xFAblico",
        action: "Comunique-se recebido \u2014 SMUL",
        details: "Exig\xEAncia publicada no Di\xE1rio Oficial. Prazo fatal de atendimento: 4 dias.",
        ipAddress: "200.148.12.44"
      }
    ],
    createdAt: "15/10/2026"
  },
  {
    id: "proj-galpao-sul",
    name: "Galp\xE3o Log\xEDstico Sul",
    clientName: "Construtora Horizonte",
    clientEmail: "engenharia@horizonteconstrutora.com.br",
    clientPhone: "(11) 97230-8890",
    typology: "Industrial & Log\xEDstica",
    areaM2: 2850,
    address: "Rodovia Anchieta, km 22 \u2014 Distrito Industrial",
    cityNeighborhood: "S\xE3o Bernardo do Campo / Demarchi",
    iptuNumber: "092.440.1180-9",
    matriculaNumber: "Matr\xEDcula n\xBA 59.102 \u2014 2\xBA CRI SBC",
    inCondominium: false,
    rrtPrincipal: "RRT CAU n\xBA 14611084",
    responsibilityDays: {
      office: 19,
      client: 4,
      publicOrgan: 29
    },
    technicalStages: [
      {
        key: "levantamento",
        label: "Levantamento & Briefing",
        description: "Topografia cadastral, sondagem SPT e faixa de dom\xEDnio DER.",
        status: "Aprovada",
        version: 1,
        deliverableName: "Levantamento_GalpaoSul_v1.pdf",
        updatedAt: "05/09/2026",
        approvedAt: "06/09/2026 10:15"
      },
      {
        key: "estudo_preliminar",
        label: "Estudo Preliminar",
        description: "Docas de carga, p\xE1tio de manobra de carretas e bloco administrativo.",
        status: "Aprovada",
        version: 1,
        deliverableName: "Estudo_GalpaoSul_v1.pdf",
        updatedAt: "14/09/2026",
        approvedAt: "15/09/2026 15:40"
      },
      {
        key: "anteprojeto",
        label: "Anteprojeto",
        description: "Estrutura pr\xE9-moldada, piso protendido 6t/m\xB2 e reservat\xF3rio de inc\xEAndio.",
        status: "Aprovada",
        version: 2,
        deliverableName: "Anteprojeto_GalpaoSul_v2.pdf",
        updatedAt: "25/09/2026",
        approvedAt: "26/09/2026 09:50"
      },
      {
        key: "projeto_legal",
        label: "Projeto Legal",
        description: "Prancha completa Prefeitura SBC e Projeto T\xE9cnico de Inc\xEAndio (AVCB).",
        status: "Aprovada",
        version: 2,
        deliverableName: "Projeto_Legal_GalpaoSul_v2.pdf",
        updatedAt: "08/10/2026",
        approvedAt: "09/10/2026 17:00"
      },
      {
        key: "executivo",
        label: "Projeto Executivo",
        description: "Caderno executivo completo para obra e as-built de licenciamento.",
        status: "Aprovada",
        version: 1,
        deliverableName: "Executivo_GalpaoSul_v1.pdf",
        updatedAt: "22/11/2026",
        approvedAt: "24/11/2026 14:22"
      }
    ],
    legalTracks: [
      {
        organKey: "condominio",
        organName: "Condom\xEDnio Industrial",
        scopeLabel: "Lote independente em via p\xFAblica",
        status: "N\xE3o Aplic\xE1vel"
      },
      {
        organKey: "prefeitura",
        organName: "Prefeitura de S\xE3o Bernardo do Campo",
        scopeLabel: "Alvar\xE1 de Constru\xE7\xE3o Industrial",
        status: "Alvar\xE1 Emitido",
        protocolNumber: "SBC-2026.11092-5",
        daysElapsed: 21
      },
      {
        organKey: "bombeiros",
        organName: "Corpo de Bombeiros (CBPMESP)",
        scopeLabel: "Projeto T\xE9cnico (PT) + Hidrantes",
        status: "Aprovado",
        protocolNumber: "PT-440219/2026",
        daysElapsed: 16
      },
      {
        organKey: "visa",
        organName: "Vigil\xE2ncia Sanit\xE1ria",
        scopeLabel: "Armazenagem Seca (Isento LTA)",
        status: "N\xE3o Aplic\xE1vel"
      }
    ],
    clientDocuments: [
      {
        id: "doc-gs-1",
        title: "Matr\xEDcula Atualizada do Im\xF3vel",
        helperText: "Certid\xE3o de inteiro teor com averba\xE7\xE3o de desdobro.",
        status: "Validado",
        fileName: "Matricula_59102_SBC.pdf",
        uploadedAt: "02/09/2026 11:00"
      },
      {
        id: "doc-gs-2",
        title: "Certid\xE3o de Uso e Ocupa\xE7\xE3o do Solo (SBC)",
        helperText: "Documento municipal confirmando zona industrial ZUPI-1.",
        status: "Validado",
        fileName: "Certidao_UsoSolo_SBC.pdf",
        uploadedAt: "03/09/2026 16:12"
      },
      {
        id: "doc-gs-3",
        title: "Contrato Social \u2014 Construtora Horizonte",
        helperText: "Procura\xE7\xE3o e documento do representante legal.",
        status: "Validado",
        fileName: "Contrato_Horizonte_2026.pdf",
        uploadedAt: "03/09/2026 16:15"
      }
    ],
    deliverables: [
      {
        id: "del-gs-1",
        title: "RRT Definitivo de Projeto e Execu\xE7\xE3o",
        category: "RRT / CAU",
        stageKey: "executivo",
        version: 1,
        fileName: "RRT_14611084_GalpaoSul.pdf",
        rrtNumber: "14611084",
        uploadedAt: "10/10/2026 10:00",
        author: "Arq. Beatriz Nogueira (CAU A94821-0)",
        isFinalDossier: true
      },
      {
        id: "del-gs-2",
        title: "Prancha Legal Carimbada pela Prefeitura SBC",
        category: "Prancha T\xE9cnica",
        stageKey: "projeto_legal",
        version: 2,
        fileName: "Projeto_Legal_GalpaoSul_Carimbado_v2.pdf",
        uploadedAt: "28/11/2026 14:10",
        author: "Arq. Beatriz Nogueira (CAU A94821-0)",
        isFinalDossier: true
      },
      {
        id: "del-gs-3",
        title: "Alvar\xE1 de Constru\xE7\xE3o n\xBA 2026/01948-SBC",
        category: "Alvar\xE1 / Licen\xE7a",
        stageKey: "projeto_legal",
        version: 1,
        fileName: "Alvara_Construcao_2026_01948_GalpaoSul.pdf",
        uploadedAt: "30/11/2026 09:45",
        author: "Prefeitura de S\xE3o Bernardo do Campo",
        isFinalDossier: true
      },
      {
        id: "del-gs-4",
        title: "Aprova\xE7\xE3o Projeto T\xE9cnico Bombeiros (FAT/PT)",
        category: "Alvar\xE1 / Licen\xE7a",
        stageKey: "projeto_legal",
        version: 1,
        fileName: "Aprovacao_PT_440219_CBPMESP.pdf",
        uploadedAt: "26/11/2026 16:20",
        author: "Corpo de Bombeiros PMESP",
        isFinalDossier: true
      }
    ],
    protocols: [
      {
        id: "prot-gs-1",
        organ: "Prefeitura de S\xE3o Bernardo do Campo",
        protocolNumber: "SBC-2026.11092-5",
        submittedAt: "09/11/2026",
        daysElapsed: 21,
        status: "Alvar\xE1 Emitido"
      },
      {
        id: "prot-gs-2",
        organ: "Corpo de Bombeiros (CBPMESP)",
        protocolNumber: "PT-440219/2026",
        submittedAt: "10/11/2026",
        daysElapsed: 16,
        status: "Deferido"
      }
    ],
    comuniqueSes: [
      {
        id: "com-gs-1",
        organ: "Corpo de Bombeiros (CBPMESP)",
        description: "Detalhar reserva t\xE9cnica de inc\xEAndio (RTI) de 36.000 litros no corte esquem\xE1tico.",
        deadlineDays: 15,
        requiresClientAction: false,
        status: "Respondido",
        createdAt: "16/11/2026",
        respondedAt: "18/11/2026"
      }
    ],
    auditLog: [
      {
        id: "log-gs-1",
        timestamp: "09/10/2026 17:00:12",
        actor: "Construtora Horizonte (Dir. Eng. Paulo)",
        actorRole: "Cliente",
        category: "Aprova\xE7\xE3o Formal",
        action: "Aprova\xE7\xE3o Formal: Projeto Legal (v2)",
        details: "Projeto legal validado para protocolo municipal e bombeiros.",
        ipAddress: "191.32.77.105"
      },
      {
        id: "log-gs-2",
        timestamp: "26/11/2026 16:20:44",
        actor: "Arq. Beatriz Nogueira",
        actorRole: "Arquiteto",
        category: "\xD3rg\xE3o P\xFAblico",
        action: "Projeto T\xE9cnico Bombeiros Deferido",
        details: "Protocolo PT-440219/2026 aprovado sem ressalvas.",
        ipAddress: "200.148.12.44"
      },
      {
        id: "log-gs-3",
        timestamp: "30/11/2026 09:45:03",
        actor: "Arq. Beatriz Nogueira",
        actorRole: "Arquiteto",
        category: "\xD3rg\xE3o P\xFAblico",
        action: "Alvar\xE1 de Constru\xE7\xE3o Emitido (n\xBA 2026/01948-SBC)",
        details: "Dossi\xEA final completo liberado no Cofre Final do Cliente.",
        ipAddress: "200.148.12.44"
      }
    ],
    createdAt: "01/09/2026"
  }
];

// src/db/repository.ts
var seedPromise = null;
function formatNowBr(includeSeconds = true) {
  const now = /* @__PURE__ */ new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return includeSeconds ? `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}` : `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}
function formatDateOnlyBr() {
  const now = /* @__PURE__ */ new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
async function ensureInitialSeed() {
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        const existingTeam = await db.select().from(equipeAutorizada).limit(1);
        if (existingTeam.length === 0) {
          await db.insert(equipeAutorizada).values([
            {
              email: "ricardosimoesempresa@gmail.com",
              nomeCompleto: "Ricardo Sim\xF5es",
              registroCau: "CAU/SP PJ-48291-0",
              perfil: "admin",
              ativo: true
            },
            {
              email: "beatriz@studiovertice.arq.br",
              nomeCompleto: "Arq. Beatriz Nogueira",
              registroCau: "CAU/SP A94821-0",
              perfil: "arquiteto",
              ativo: true
            }
          ]).onConflictDoNothing();
        }
        const existingLeads = await db.select().from(leads).limit(1);
        if (existingLeads.length === 0) {
          for (const l of INITIAL_LEADS) {
            await db.insert(leads).values({
              id: l.id,
              demandType: l.demandType,
              cityNeighborhood: l.cityNeighborhood,
              propertyType: l.propertyType,
              inCondominium: l.inCondominium,
              condominiumName: l.condominiumName ?? null,
              docsInHand: l.docsInHand,
              attachedFiles: l.attachedFiles,
              estimatedAreaM2: l.estimatedAreaM2,
              investmentRange: l.investmentRange,
              clientName: l.clientName,
              clientEmail: l.clientEmail,
              clientWhatsApp: l.clientWhatsApp,
              status: l.status,
              viability: l.viability,
              convertedProjectId: l.convertedProjectId ?? null,
              aceitouLgpd: true,
              createdAt: l.createdAt
            }).onConflictDoNothing();
          }
        }
        const existingProjects = await db.select().from(projetos).limit(1);
        if (existingProjects.length === 0) {
          for (const p of INITIAL_PROJECTS) {
            await insertFullProject(p);
          }
        }
      } catch (error) {
        seedPromise = null;
        console.error("Erro ao inicializar seed do banco:", error);
        throw new Error("Falha ao inicializar dados base no banco.", { cause: error });
      }
    })();
  }
  return seedPromise;
}
async function insertFullProject(p) {
  await db.insert(projetos).values({
    id: p.id,
    name: p.name,
    clientName: p.clientName,
    clientEmail: p.clientEmail.toLowerCase(),
    clientPhone: p.clientPhone,
    typology: p.typology,
    areaM2: p.areaM2,
    address: p.address,
    cityNeighborhood: p.cityNeighborhood,
    iptuNumber: p.iptuNumber,
    matriculaNumber: p.matriculaNumber,
    inCondominium: p.inCondominium,
    condominiumName: p.condominiumName ?? null,
    rrtPrincipal: p.rrtPrincipal,
    officeDays: p.responsibilityDays.office,
    clientDays: p.responsibilityDays.client,
    publicOrganDays: p.responsibilityDays.publicOrgan,
    createdAt: p.createdAt
  }).onConflictDoNothing();
  for (let i = 0; i < p.technicalStages.length; i++) {
    const st = p.technicalStages[i];
    await db.insert(etapasTecnicas).values({
      projetoId: p.id,
      ordem: i,
      key: st.key,
      label: st.label,
      description: st.description,
      status: st.status,
      version: st.version,
      deliverableName: st.deliverableName ?? null,
      updatedAt: st.updatedAt,
      approvedAt: st.approvedAt ?? null,
      clientComment: st.clientComment ?? null
    });
  }
  for (const lt of p.legalTracks) {
    await db.insert(trilhaLegal).values({
      projetoId: p.id,
      organKey: lt.organKey,
      organName: lt.organName,
      scopeLabel: lt.scopeLabel,
      status: lt.status,
      protocolNumber: lt.protocolNumber ?? null,
      daysElapsed: lt.daysElapsed ?? null,
      notes: lt.notes ?? null
    });
  }
  for (const doc of p.clientDocuments) {
    await db.insert(documentosCliente).values({
      id: doc.id,
      projetoId: p.id,
      title: doc.title,
      helperText: doc.helperText,
      status: doc.status,
      fileName: doc.fileName ?? null,
      uploadedAt: doc.uploadedAt ?? null,
      rejectionReason: doc.rejectionReason ?? null
    }).onConflictDoNothing();
  }
  for (const del of p.deliverables) {
    await db.insert(entregaveisEscritorio).values({
      id: del.id,
      projetoId: p.id,
      title: del.title,
      category: del.category,
      stageKey: del.stageKey ?? null,
      version: del.version,
      fileName: del.fileName,
      rrtNumber: del.rrtNumber ?? null,
      uploadedAt: del.uploadedAt,
      author: del.author,
      isFinalDossier: Boolean(del.isFinalDossier)
    }).onConflictDoNothing();
  }
  for (const prot of p.protocols) {
    await db.insert(protocolosOrgaos).values({
      id: prot.id,
      projetoId: p.id,
      organ: prot.organ,
      protocolNumber: prot.protocolNumber,
      submittedAt: prot.submittedAt,
      daysElapsed: prot.daysElapsed,
      status: prot.status
    }).onConflictDoNothing();
  }
  for (const com of p.comuniqueSes) {
    await db.insert(exigenciasComuniqueSe).values({
      id: com.id,
      projetoId: p.id,
      organ: com.organ,
      description: com.description,
      deadlineDays: com.deadlineDays,
      requiresClientAction: com.requiresClientAction,
      status: com.status,
      createdAt: com.createdAt,
      respondedAt: com.respondedAt ?? null
    }).onConflictDoNothing();
  }
  for (const log of p.auditLog) {
    await db.insert(historicoJuridico).values({
      id: log.id,
      projetoId: p.id,
      timestamp: log.timestamp,
      actor: log.actor,
      actorRole: log.actorRole,
      category: log.category,
      action: log.action,
      details: log.details,
      ipAddress: log.ipAddress
    }).onConflictDoNothing();
  }
}
async function resolveUserRoleAndSync(uid, rawEmail, displayName) {
  try {
    const email = rawEmail.trim().toLowerCase();
    const safeName = displayName.trim() || email.split("@")[0];
    const allowlistMatches = await db.select().from(equipeAutorizada).where(eq(sql`lower(${equipeAutorizada.email})`, email)).limit(1);
    let role = "cliente";
    if (allowlistMatches.length > 0 && allowlistMatches[0].ativo) {
      role = allowlistMatches[0].perfil === "admin" ? "admin" : "arquiteto";
    }
    const formatRow = (row) => ({
      id: row.id,
      uid: row.uid,
      email: row.email,
      nome: row.nome,
      tipoConta: row.tipoConta,
      aceitouLgpdEm: row.aceitouLgpdEm
    });
    const byUid = await db.select().from(usuarios).where(eq(usuarios.uid, uid)).limit(1);
    if (byUid.length > 0) {
      const existing = byUid[0];
      if (existing.email === email && existing.nome === safeName && existing.tipoConta === role) {
        return formatRow(existing);
      }
      const updated = await db.update(usuarios).set({ email, nome: safeName, tipoConta: role }).where(eq(usuarios.id, existing.id)).returning();
      return formatRow(updated[0]);
    }
    const byEmail = await db.select().from(usuarios).where(eq(sql`lower(${usuarios.email})`, email)).limit(1);
    if (byEmail.length > 0) {
      const updated = await db.update(usuarios).set({ uid, email, nome: safeName, tipoConta: role }).where(eq(usuarios.id, byEmail[0].id)).returning();
      return formatRow(updated[0]);
    }
    try {
      const inserted = await db.insert(usuarios).values({
        uid,
        email,
        nome: safeName,
        tipoConta: role
      }).returning();
      return formatRow(inserted[0]);
    } catch (insertError) {
      const pgCode = insertError?.code || insertError?.cause?.code;
      if (pgCode === "23505") {
        const retryUid = await db.select().from(usuarios).where(eq(usuarios.uid, uid)).limit(1);
        if (retryUid.length > 0) {
          return formatRow(retryUid[0]);
        }
        const retryEmail = await db.select().from(usuarios).where(eq(sql`lower(${usuarios.email})`, email)).limit(1);
        if (retryEmail.length > 0) {
          const updated = await db.update(usuarios).set({ uid, email, nome: safeName, tipoConta: role }).where(eq(usuarios.id, retryEmail[0].id)).returning();
          return formatRow(updated[0]);
        }
      }
      throw insertError;
    }
  } catch (error) {
    console.error("Erro ao sincronizar usu\xE1rio no banco:", error);
    throw new Error("Falha ao validar perfil do usu\xE1rio.", { cause: error });
  }
}
async function acceptUserLgpd(uid) {
  try {
    await db.update(usuarios).set({ aceitouLgpdEm: /* @__PURE__ */ new Date() }).where(eq(usuarios.uid, uid));
  } catch (error) {
    console.error("Erro ao registrar aceite LGPD:", error);
    throw new Error("N\xE3o foi poss\xEDvel registrar o consentimento LGPD.", { cause: error });
  }
}
async function getTeamAllowlist() {
  try {
    return await db.select().from(equipeAutorizada).orderBy(asc(equipeAutorizada.id));
  } catch (error) {
    console.error("Erro ao listar equipe autorizada:", error);
    throw new Error("Falha ao carregar lista de arquitetos autorizados.", { cause: error });
  }
}
async function addTeamMember(payload) {
  try {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const inserted = await db.insert(equipeAutorizada).values({
      email: normalizedEmail,
      nomeCompleto: payload.nomeCompleto.trim(),
      registroCau: payload.registroCau?.trim() || null,
      perfil: payload.perfil,
      ativo: true
    }).returning();
    return inserted[0];
  } catch (error) {
    console.error("Erro ao adicionar membro da equipe:", error);
    throw new Error("N\xE3o foi poss\xEDvel cadastrar este e-mail (verifique se j\xE1 existe).", {
      cause: error
    });
  }
}
async function updateTeamMember(id, updates) {
  try {
    const updated = await db.update(equipeAutorizada).set(updates).where(eq(equipeAutorizada.id, id)).returning();
    return updated[0] || null;
  } catch (error) {
    console.error("Erro ao atualizar membro da equipe:", error);
    throw new Error("Falha ao atualizar permiss\xF5es do membro.", { cause: error });
  }
}
async function deleteTeamMember(id) {
  try {
    await db.delete(equipeAutorizada).where(eq(equipeAutorizada.id, id));
  } catch (error) {
    console.error("Erro ao remover membro da equipe:", error);
    throw new Error("Falha ao remover membro da lista de permiss\xF5es.", { cause: error });
  }
}
async function getAllLeads() {
  try {
    await ensureInitialSeed();
    const rows = await db.select().from(leads).orderBy(desc(leads.criadoEm));
    return rows.map((r) => ({
      id: r.id,
      demandType: r.demandType,
      cityNeighborhood: r.cityNeighborhood,
      propertyType: r.propertyType,
      inCondominium: r.inCondominium,
      condominiumName: r.condominiumName ?? void 0,
      docsInHand: r.docsInHand,
      attachedFiles: r.attachedFiles,
      estimatedAreaM2: r.estimatedAreaM2,
      investmentRange: r.investmentRange,
      clientName: r.clientName,
      clientEmail: r.clientEmail,
      clientWhatsApp: r.clientWhatsApp,
      status: r.status,
      createdAt: r.createdAt,
      viability: r.viability,
      convertedProjectId: r.convertedProjectId ?? void 0
    }));
  } catch (error) {
    console.error("Erro ao buscar leads:", error);
    throw new Error("Falha ao carregar lista de leads.", { cause: error });
  }
}
async function createLead(input) {
  try {
    await ensureInitialSeed();
    const id = `lead-${Date.now()}`;
    const createdAt = formatNowBr(false);
    const viability = {
      zoning: "",
      occupancyRate: "",
      far: "",
      setbacks: "",
      summary: ""
    };
    await db.insert(leads).values({
      id,
      demandType: input.demandType,
      cityNeighborhood: input.cityNeighborhood,
      propertyType: input.propertyType,
      inCondominium: input.inCondominium,
      condominiumName: input.condominiumName ?? null,
      docsInHand: input.docsInHand,
      attachedFiles: input.attachedFiles,
      estimatedAreaM2: input.estimatedAreaM2,
      investmentRange: input.investmentRange,
      clientName: input.clientName,
      clientEmail: input.clientEmail.trim().toLowerCase(),
      clientWhatsApp: input.clientWhatsApp,
      status: "Novo Briefing",
      viability,
      aceitouLgpd: true,
      createdAt
    });
    return {
      ...input,
      clientEmail: input.clientEmail.trim().toLowerCase(),
      id,
      status: "Novo Briefing",
      createdAt,
      viability
    };
  } catch (error) {
    console.error("Erro ao salvar lead:", error);
    throw new Error("Falha ao salvar briefing no banco de dados.", { cause: error });
  }
}
async function updateLeadViabilityDb(leadId, notes) {
  try {
    const existing = await db.select().from(leads).where(eq(leads.id, leadId)).limit(1);
    if (existing.length === 0) return null;
    const nextStatus = existing[0].status === "Novo Briefing" ? "Em Viabilidade" : existing[0].status;
    await db.update(leads).set({ viability: notes, status: nextStatus }).where(eq(leads.id, leadId));
    return { ...existing[0], viability: notes, status: nextStatus };
  } catch (error) {
    console.error("Erro ao atualizar viabilidade:", error);
    throw new Error("Falha ao salvar estudo de viabilidade.", { cause: error });
  }
}
async function getProjectOwnerEmail(projectId) {
  try {
    const rows = await db.select({ clientEmail: projetos.clientEmail }).from(projetos).where(eq(projetos.id, projectId)).limit(1);
    return rows[0]?.clientEmail ?? null;
  } catch (error) {
    console.error("Erro ao verificar dono do projeto:", error);
    throw new Error("Erro ao consultar projeto.", { cause: error });
  }
}
async function hydrateProject(row) {
  const [stages, legals, docs, deliverables, protocols, comuniques, logs] = await Promise.all([
    db.select().from(etapasTecnicas).where(eq(etapasTecnicas.projetoId, row.id)).orderBy(asc(etapasTecnicas.ordem)),
    db.select().from(trilhaLegal).where(eq(trilhaLegal.projetoId, row.id)).orderBy(asc(trilhaLegal.id)),
    db.select().from(documentosCliente).where(eq(documentosCliente.projetoId, row.id)),
    db.select().from(entregaveisEscritorio).where(eq(entregaveisEscritorio.projetoId, row.id)),
    db.select().from(protocolosOrgaos).where(eq(protocolosOrgaos.projetoId, row.id)),
    db.select().from(exigenciasComuniqueSe).where(eq(exigenciasComuniqueSe.projetoId, row.id)),
    db.select().from(historicoJuridico).where(eq(historicoJuridico.projetoId, row.id)).orderBy(desc(historicoJuridico.criadoEm))
  ]);
  return {
    id: row.id,
    name: row.name,
    clientName: row.clientName,
    clientEmail: row.clientEmail,
    clientPhone: row.clientPhone,
    typology: row.typology,
    areaM2: row.areaM2,
    address: row.address,
    cityNeighborhood: row.cityNeighborhood,
    iptuNumber: row.iptuNumber,
    matriculaNumber: row.matriculaNumber,
    inCondominium: row.inCondominium,
    condominiumName: row.condominiumName ?? void 0,
    rrtPrincipal: row.rrtPrincipal,
    responsibilityDays: {
      office: row.officeDays,
      client: row.clientDays,
      publicOrgan: row.publicOrganDays
    },
    technicalStages: stages.map((s) => ({
      key: s.key,
      label: s.label,
      description: s.description,
      status: s.status,
      version: s.version,
      deliverableName: s.deliverableName ?? void 0,
      updatedAt: s.updatedAt,
      approvedAt: s.approvedAt ?? void 0,
      clientComment: s.clientComment ?? void 0
    })),
    legalTracks: legals.map((l) => ({
      organKey: l.organKey,
      organName: l.organName,
      scopeLabel: l.scopeLabel,
      status: l.status,
      protocolNumber: l.protocolNumber ?? void 0,
      daysElapsed: l.daysElapsed ?? void 0,
      notes: l.notes ?? void 0
    })),
    clientDocuments: docs.map((d) => ({
      id: d.id,
      title: d.title,
      helperText: d.helperText,
      status: d.status,
      fileName: d.fileName ?? void 0,
      uploadedAt: d.uploadedAt ?? void 0,
      rejectionReason: d.rejectionReason ?? void 0
    })),
    deliverables: deliverables.map((del) => ({
      id: del.id,
      title: del.title,
      category: del.category,
      stageKey: del.stageKey ?? void 0,
      version: del.version,
      fileName: del.fileName,
      rrtNumber: del.rrtNumber ?? void 0,
      uploadedAt: del.uploadedAt,
      author: del.author,
      isFinalDossier: del.isFinalDossier
    })),
    protocols: protocols.map((pr) => ({
      id: pr.id,
      organ: pr.organ,
      protocolNumber: pr.protocolNumber,
      submittedAt: pr.submittedAt,
      daysElapsed: pr.daysElapsed,
      status: pr.status
    })),
    comuniqueSes: comuniques.map((c) => ({
      id: c.id,
      organ: c.organ,
      description: c.description,
      deadlineDays: c.deadlineDays,
      requiresClientAction: c.requiresClientAction,
      status: c.status,
      createdAt: c.createdAt,
      respondedAt: c.respondedAt ?? void 0
    })),
    auditLog: logs.map((lg) => ({
      id: lg.id,
      timestamp: lg.timestamp,
      actor: lg.actor,
      actorRole: lg.actorRole,
      category: lg.category,
      action: lg.action,
      details: lg.details,
      ipAddress: lg.ipAddress
    })),
    createdAt: row.createdAt
  };
}
async function getProjectsForUser(user) {
  try {
    await ensureInitialSeed();
    const isStaff = user.tipoConta === "admin" || user.tipoConta === "arquiteto";
    const rows = isStaff ? await db.select().from(projetos).orderBy(desc(projetos.criadoEm)) : await db.select().from(projetos).where(eq(sql`lower(${projetos.clientEmail})`, user.email.toLowerCase())).orderBy(desc(projetos.criadoEm));
    return await Promise.all(rows.map(hydrateProject));
  } catch (error) {
    console.error("Erro ao buscar projetos:", error);
    throw new Error("Falha ao carregar projetos do banco de dados.", { cause: error });
  }
}
async function convertLeadToProjectDb(leadId, actorName, ipAddress, overrides) {
  try {
    const found = await db.select().from(leads).where(eq(leads.id, leadId)).limit(1);
    if (found.length === 0) return null;
    const targetLead = found[0];
    const projectId = `proj-${Date.now()}`;
    const hasMatricula = targetLead.docsInHand.includes("Matr\xEDcula do Im\xF3vel");
    const hasIptu = targetLead.docsInHand.includes("Carn\xEA de IPTU");
    const hasTopo = targetLead.docsInHand.includes("Levantamento Topogr\xE1fico");
    const defaultProjectName = overrides?.projectName?.trim() || `${targetLead.demandType === "Reforma Comercial" ? "Comercial" : "Projeto"} ${targetLead.clientName.split(" ")[0]} \xB7 ${targetLead.cityNeighborhood.split("/")[0].trim()}`;
    const isCommercial = targetLead.propertyType === "Sala Comercial" || targetLead.propertyType === "Galp\xE3o" || targetLead.demandType === "Reforma Comercial";
    const rrtCode = String(1498e4 + Math.floor(Math.random() * 19e3));
    const clientEmail = (overrides?.clientEmail?.trim() || targetLead.clientEmail).toLowerCase();
    const newProject = {
      id: projectId,
      name: defaultProjectName,
      clientName: targetLead.clientName,
      clientEmail,
      clientPhone: targetLead.clientWhatsApp,
      typology: `${targetLead.demandType} \xB7 ${targetLead.propertyType}`,
      areaM2: targetLead.estimatedAreaM2 || 250,
      address: overrides?.address?.trim() || `${targetLead.cityNeighborhood} (Endere\xE7o em confer\xEAncia)`,
      cityNeighborhood: targetLead.cityNeighborhood,
      iptuNumber: overrides?.iptuNumber?.trim() || "000.000.0000-0 (A confirmar)",
      matriculaNumber: overrides?.matriculaNumber?.trim() || "Matr\xEDcula em confer\xEAncia documental",
      inCondominium: targetLead.inCondominium,
      condominiumName: targetLead.condominiumName ?? void 0,
      rrtPrincipal: `RRT CAU n\xBA ${rrtCode}`,
      responsibilityDays: { office: 2, client: 1, publicOrgan: 0 },
      technicalStages: [
        {
          key: "levantamento",
          label: "Levantamento & Briefing",
          description: "Confer\xEAncia documental, medi\xE7\xE3o in loco e valida\xE7\xE3o de par\xE2metros urban\xEDsticos.",
          status: "Em Andamento",
          version: 1,
          deliverableName: "Checklist_Levantamento_v1.pdf",
          updatedAt: formatDateOnlyBr()
        },
        {
          key: "estudo_preliminar",
          label: "Estudo Preliminar",
          description: "Zoneamento funcional, implanta\xE7\xE3o, plantas baixas e volumetria.",
          status: "N\xE3o Iniciada",
          version: 0,
          updatedAt: "\u2014"
        },
        {
          key: "anteprojeto",
          label: "Anteprojeto",
          description: "Compatibiliza\xE7\xE3o com estrutura, el\xE9trica e hidr\xE1ulica.",
          status: "N\xE3o Iniciada",
          version: 0,
          updatedAt: "\u2014"
        },
        {
          key: "projeto_legal",
          label: "Projeto Legal",
          description: "Prancha t\xE9cnica legal para aprova\xE7\xE3o nos \xF3rg\xE3os competentes.",
          status: "N\xE3o Iniciada",
          version: 0,
          updatedAt: "\u2014"
        },
        {
          key: "executivo",
          label: "Projeto Executivo",
          description: "Caderno executivo de obra e memorial descritivo.",
          status: "N\xE3o Iniciada",
          version: 0,
          updatedAt: "\u2014"
        }
      ],
      legalTracks: [
        {
          organKey: "condominio",
          organName: targetLead.condominiumName || "Condom\xEDnio / Associa\xE7\xE3o",
          scopeLabel: "An\xE1lise de Diretrizes Internas",
          status: targetLead.inCondominium ? "Pendente" : "N\xE3o Aplic\xE1vel"
        },
        {
          organKey: "prefeitura",
          organName: "Prefeitura Municipal",
          scopeLabel: "Alvar\xE1 / Licen\xE7a de Obra",
          status: "Pendente"
        },
        {
          organKey: "bombeiros",
          organName: "Corpo de Bombeiros",
          scopeLabel: isCommercial ? "CLCB / Projeto T\xE9cnico" : "Residencial Unifamiliar",
          status: isCommercial ? "Pendente" : "N\xE3o Aplic\xE1vel"
        },
        {
          organKey: "visa",
          organName: "Vigil\xE2ncia Sanit\xE1ria",
          scopeLabel: isCommercial ? "LTA \u2014 Avalia\xE7\xE3o de Uso" : "N\xE3o Aplic\xE1vel",
          status: isCommercial ? "Pendente" : "N\xE3o Aplic\xE1vel"
        }
      ],
      clientDocuments: [
        {
          id: `doc-${projectId}-1`,
          title: "Matr\xEDcula Atualizada do Im\xF3vel",
          helperText: "Certid\xE3o de inteiro teor obtida no Cart\xF3rio de Registro de Im\xF3veis (emitida h\xE1 menos de 30 dias).",
          status: hasMatricula ? "Em An\xE1lise" : "Pendente",
          fileName: hasMatricula ? targetLead.attachedFiles[0] || "Matricula_Briefing.pdf" : void 0,
          uploadedAt: hasMatricula ? formatNowBr(false) : void 0
        },
        {
          id: `doc-${projectId}-2`,
          title: "Carn\xEA de IPTU (Capa e Folha de Dados)",
          helperText: "Folha cadastral do IPTU com inscri\xE7\xE3o e \xE1rea do terreno/unidade.",
          status: hasIptu ? "Em An\xE1lise" : "Pendente",
          fileName: hasIptu ? "IPTU_Briefing.pdf" : void 0,
          uploadedAt: hasIptu ? formatNowBr(false) : void 0
        },
        {
          id: `doc-${projectId}-3`,
          title: "RG e CPF / Contrato Social do Titular",
          helperText: "Documento oficial do propriet\xE1rio ou representante legal.",
          status: "Pendente"
        },
        {
          id: `doc-${projectId}-4`,
          title: "Levantamento Topogr\xE1fico Planialtim\xE9trico",
          helperText: "Planta com curvas de n\xEDvel e dimens\xF5es reais do im\xF3vel.",
          status: hasTopo ? "Em An\xE1lise" : "Pendente",
          fileName: hasTopo ? "Topografia_Briefing.pdf" : void 0,
          uploadedAt: hasTopo ? formatNowBr(false) : void 0
        }
      ],
      deliverables: [
        {
          id: `del-${projectId}-1`,
          title: "RRT Inicial de Estudo e Viabilidade",
          category: "RRT / CAU",
          stageKey: "levantamento",
          version: 1,
          fileName: `RRT_${rrtCode}_Inicial.pdf`,
          rrtNumber: rrtCode,
          uploadedAt: formatNowBr(false),
          author: actorName
        }
      ],
      protocols: [],
      comuniqueSes: [],
      auditLog: [
        {
          id: `log-${projectId}-1`,
          timestamp: formatNowBr(true),
          actor: actorName,
          actorRole: "Arquiteto",
          category: "Sistema",
          action: "Projeto criado a partir de Briefing Inteligente",
          details: `Lead "${targetLead.clientName}" (${clientEmail}) convertido em projeto ativo.`,
          ipAddress
        }
      ],
      createdAt: formatDateOnlyBr()
    };
    await insertFullProject(newProject);
    await db.update(leads).set({ status: "Convertido", convertedProjectId: projectId }).where(eq(leads.id, leadId));
    return newProject;
  } catch (error) {
    console.error("Erro ao converter lead em projeto:", error);
    throw new Error("Falha ao converter lead em projeto ativo.", { cause: error });
  }
}
async function addAuditLogDb(projetoId, entry) {
  const newEntry = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    projetoId,
    timestamp: formatNowBr(true),
    actor: entry.actor,
    actorRole: entry.actorRole,
    category: entry.category,
    action: entry.action,
    details: entry.details,
    ipAddress: entry.ipAddress
  };
  await db.insert(historicoJuridico).values(newEntry);
  return newEntry;
}
async function updateProjectClientEmailDb(projectId, newEmail, actorName, ipAddress) {
  try {
    const cleanEmail = newEmail.trim().toLowerCase();
    await db.update(projetos).set({ clientEmail: cleanEmail }).where(eq(projetos.id, projectId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Sistema",
      action: "E-mail de acesso do cliente atualizado",
      details: `Portal do Cliente vinculado ao e-mail ${cleanEmail}.`,
      ipAddress
    });
  } catch (error) {
    console.error("Erro ao atualizar e-mail do cliente:", error);
    throw new Error("Falha ao vincular e-mail do cliente ao projeto.", { cause: error });
  }
}
async function requestStageApprovalDb(projectId, stageKey, actorName, ipAddress) {
  try {
    const rows = await db.select().from(etapasTecnicas).where(eq(etapasTecnicas.projetoId, projectId));
    const target = rows.find((r) => r.key === stageKey);
    if (!target) return null;
    const nextVersion = target.version === 0 ? 1 : target.version;
    const fileName = target.deliverableName || `${target.label.replace(/\s+/g, "_")}_v${nextVersion}.pdf`;
    await db.update(etapasTecnicas).set({
      status: "Aguardando Aprova\xE7\xE3o",
      version: nextVersion,
      deliverableName: fileName,
      updatedAt: formatDateOnlyBr()
    }).where(eq(etapasTecnicas.id, target.id));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Documento",
      action: `Aprova\xE7\xE3o solicitada: ${target.label} (v${nextVersion})`,
      details: `Prancha ${fileName} enviada para aceite formal do cliente no Portal.`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao solicitar aprova\xE7\xE3o:", error);
    throw new Error("Falha ao solicitar aprova\xE7\xE3o da etapa.", { cause: error });
  }
}
async function updateTechnicalStageStatusDb(projectId, stageKey, status, actorName, ipAddress) {
  try {
    const rows = await db.select().from(etapasTecnicas).where(eq(etapasTecnicas.projetoId, projectId));
    const target = rows.find((r) => r.key === stageKey);
    if (!target) return null;
    const nextVersion = target.version === 0 && status !== "N\xE3o Iniciada" ? 1 : target.version;
    await db.update(etapasTecnicas).set({
      status,
      version: nextVersion,
      updatedAt: formatDateOnlyBr()
    }).where(eq(etapasTecnicas.id, target.id));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Sistema",
      action: `Etapa "${target.label}" alterada para ${status}`,
      details: "Atualiza\xE7\xE3o operacional no Painel do Arquiteto.",
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao atualizar etapa t\xE9cnica:", error);
    throw new Error("Falha ao atualizar status da etapa.", { cause: error });
  }
}
async function approveStageFormallyDb(projectId, stageKey, actorName, actorRole, ipAddress, comment) {
  try {
    const rows = await db.select().from(etapasTecnicas).where(eq(etapasTecnicas.projetoId, projectId)).orderBy(asc(etapasTecnicas.ordem));
    const idx = rows.findIndex((r) => r.key === stageKey);
    if (idx === -1) return null;
    const stage = rows[idx];
    const nowShort = formatNowBr(false);
    await db.update(etapasTecnicas).set({
      status: "Aprovada",
      approvedAt: nowShort,
      clientComment: comment?.trim() || null,
      updatedAt: formatDateOnlyBr()
    }).where(eq(etapasTecnicas.id, stage.id));
    if (idx + 1 < rows.length && rows[idx + 1].status === "N\xE3o Iniciada") {
      const nextStage = rows[idx + 1];
      await db.update(etapasTecnicas).set({
        status: "Em Andamento",
        version: nextStage.version === 0 ? 1 : nextStage.version,
        updatedAt: formatDateOnlyBr()
      }).where(eq(etapasTecnicas.id, nextStage.id));
    }
    const log = await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole,
      category: "Aprova\xE7\xE3o Formal",
      action: `Aprova\xE7\xE3o Formal: ${stage.label} (v${stage.version || 1})`,
      details: `Aceite jur\xEDdico confirmado via Portal (${stage.deliverableName || "Prancha vigente"}).${comment?.trim() ? ` Coment\xE1rio: "${comment.trim()}".` : ""} Pr\xF3xima etapa t\xE9cnica liberada.`,
      ipAddress
    });
    return log;
  } catch (error) {
    console.error("Erro ao registrar aprova\xE7\xE3o formal:", error);
    throw new Error("Falha ao registrar aprova\xE7\xE3o formal da etapa.", { cause: error });
  }
}
async function updateLegalTrackStatusDb(projectId, organKey, status, actorName, ipAddress, protocolNumber) {
  try {
    const rows = await db.select().from(trilhaLegal).where(eq(trilhaLegal.projetoId, projectId));
    const target = rows.find((r) => r.organKey === organKey);
    if (!target) return null;
    await db.update(trilhaLegal).set({
      status,
      protocolNumber: protocolNumber ?? target.protocolNumber
    }).where(eq(trilhaLegal.id, target.id));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "\xD3rg\xE3o P\xFAblico",
      action: `${target.organName}: ${status}`,
      details: protocolNumber ? `Protocolo vinculado: ${protocolNumber}.` : "Status da trilha legal atualizado no workspace.",
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao atualizar trilha legal:", error);
    throw new Error("Falha ao atualizar status da trilha legal.", { cause: error });
  }
}
async function validateClientDocDb(projectId, docId, actorName, ipAddress) {
  try {
    const rows = await db.select().from(documentosCliente).where(eq(documentosCliente.id, docId));
    const doc = rows[0];
    if (!doc || doc.projetoId !== projectId) return null;
    await db.update(documentosCliente).set({ status: "Validado", rejectionReason: null }).where(eq(documentosCliente.id, docId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Documento",
      action: `Documento validado: ${doc.title}`,
      details: `Arquivo ${doc.fileName || "anexado"} conferido e aprovado pela equipe t\xE9cnica.`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao validar documento:", error);
    throw new Error("Falha ao validar documento do cliente.", { cause: error });
  }
}
async function rejectClientDocDb(projectId, docId, reason, actorName, ipAddress) {
  try {
    const rows = await db.select().from(documentosCliente).where(eq(documentosCliente.id, docId));
    const doc = rows[0];
    if (!doc || doc.projetoId !== projectId) return null;
    await db.update(documentosCliente).set({ status: "Recusado", rejectionReason: reason }).where(eq(documentosCliente.id, docId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Documento",
      action: `Documento recusado: ${doc.title}`,
      details: `Motivo informado ao cliente: "${reason}".`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao recusar documento:", error);
    throw new Error("Falha ao registrar recusa do documento.", { cause: error });
  }
}
async function clientUploadDocDb(projectId, docId, fileName, actorName, actorRole, ipAddress) {
  try {
    const rows = await db.select().from(documentosCliente).where(eq(documentosCliente.id, docId));
    const doc = rows[0];
    if (!doc || doc.projetoId !== projectId) return null;
    await db.update(documentosCliente).set({
      status: "Em An\xE1lise",
      fileName,
      uploadedAt: formatNowBr(false),
      rejectionReason: null
    }).where(eq(documentosCliente.id, docId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole,
      category: "Documento",
      action: `Upload recebido: ${doc.title}`,
      details: `Arquivo ${fileName} enviado pelo Portal para valida\xE7\xE3o do escrit\xF3rio.`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao registrar upload do cliente:", error);
    throw new Error("Falha ao registrar envio do documento.", { cause: error });
  }
}
async function uploadStudioDeliverableDb(projectId, payload, actorName, ipAddress) {
  try {
    const existing = await db.select().from(entregaveisEscritorio).where(eq(entregaveisEscritorio.projetoId, projectId));
    const matching = existing.filter(
      (d) => payload.stageKey ? d.stageKey === payload.stageKey && d.category === payload.category : d.category === payload.category
    );
    const maxVersion = matching.reduce((acc, item) => Math.max(acc, item.version), 0);
    const nextVersion = maxVersion + 1;
    const cleanSlug = payload.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    const fileName = `${cleanSlug}_v${nextVersion}.pdf`;
    await db.insert(entregaveisEscritorio).values({
      id: `del-${Date.now()}`,
      projetoId: projectId,
      title: payload.title,
      category: payload.category,
      stageKey: payload.stageKey ?? null,
      version: nextVersion,
      fileName,
      rrtNumber: payload.rrtNumber ?? null,
      uploadedAt: formatNowBr(false),
      author: actorName,
      isFinalDossier: payload.isFinalDossier ?? payload.category !== "Prancha T\xE9cnica"
    });
    if (payload.stageKey) {
      const stages = await db.select().from(etapasTecnicas).where(eq(etapasTecnicas.projetoId, projectId));
      const targetStage = stages.find((s) => s.key === payload.stageKey);
      if (targetStage) {
        await db.update(etapasTecnicas).set({
          version: nextVersion,
          deliverableName: fileName,
          updatedAt: formatDateOnlyBr()
        }).where(eq(etapasTecnicas.id, targetStage.id));
      }
    }
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "Documento",
      action: `Upload de ${payload.category} (v${nextVersion})`,
      details: `Arquivo ${fileName} versionado no Cofre do Escrit\xF3rio.`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao subir nova vers\xE3o:", error);
    throw new Error("Falha ao registrar nova vers\xE3o no Cofre.", { cause: error });
  }
}
async function addProtocolDb(projectId, payload, actorName, ipAddress) {
  try {
    await db.insert(protocolosOrgaos).values({
      id: `prot-${Date.now()}`,
      projetoId: projectId,
      organ: payload.organ,
      protocolNumber: payload.protocolNumber,
      submittedAt: formatDateOnlyBr(),
      daysElapsed: 0,
      status: payload.status
    });
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "\xD3rg\xE3o P\xFAblico",
      action: `Novo protocolo: ${payload.organ}`,
      details: `N\xFAmero ${payload.protocolNumber} registrado com status "${payload.status}".`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao registrar protocolo:", error);
    throw new Error("Falha ao salvar protocolo.", { cause: error });
  }
}
async function updateProtocolStatusDb(projectId, protocolId, status, actorName, ipAddress) {
  try {
    const rows = await db.select().from(protocolosOrgaos).where(eq(protocolosOrgaos.id, protocolId));
    const prot = rows[0];
    if (!prot || prot.projetoId !== projectId) return null;
    await db.update(protocolosOrgaos).set({ status }).where(eq(protocolosOrgaos.id, protocolId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "\xD3rg\xE3o P\xFAblico",
      action: `Protocolo ${prot.protocolNumber} atualizado para ${status}`,
      details: `\xD3rg\xE3o: ${prot.organ}.`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao atualizar protocolo:", error);
    throw new Error("Falha ao atualizar status do protocolo.", { cause: error });
  }
}
async function addComuniqueSeDb(projectId, payload, actorName, ipAddress) {
  try {
    await db.insert(exigenciasComuniqueSe).values({
      id: `com-${Date.now()}`,
      projetoId: projectId,
      organ: payload.organ,
      description: payload.description,
      deadlineDays: payload.deadlineDays,
      requiresClientAction: payload.requiresClientAction,
      status: "Ativo",
      createdAt: formatDateOnlyBr()
    });
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "\xD3rg\xE3o P\xFAblico",
      action: `Nova exig\xEAncia (Comunique-se) \u2014 ${payload.organ}`,
      details: `Prazo fatal de ${payload.deadlineDays} dias. ${payload.requiresClientAction ? "Exige a\xE7\xE3o do cliente." : "Tratativa interna t\xE9cnica."}`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao criar Comunique-se:", error);
    throw new Error("Falha ao registrar exig\xEAncia (Comunique-se).", { cause: error });
  }
}
async function resolveComuniqueSeDb(projectId, comuniqueId, actorName, ipAddress) {
  try {
    const rows = await db.select().from(exigenciasComuniqueSe).where(eq(exigenciasComuniqueSe.id, comuniqueId));
    const target = rows[0];
    if (!target || target.projetoId !== projectId) return null;
    await db.update(exigenciasComuniqueSe).set({ status: "Respondido", respondedAt: formatDateOnlyBr() }).where(eq(exigenciasComuniqueSe.id, comuniqueId));
    await addAuditLogDb(projectId, {
      actor: actorName,
      actorRole: "Arquiteto",
      category: "\xD3rg\xE3o P\xFAblico",
      action: `Comunique-se respondido \u2014 ${target.organ}`,
      details: `Atendimento protocolado para exig\xEAncia "${target.description.slice(0, 72)}...".`,
      ipAddress
    });
    return true;
  } catch (error) {
    console.error("Erro ao responder Comunique-se:", error);
    throw new Error("Falha ao marcar exig\xEAncia como respondida.", { cause: error });
  }
}

// src/middleware/auth.ts
var requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "N\xE3o autorizado: token ausente." });
  }
  const token = authHeader.split("Bearer ")[1];
  let decodedToken;
  try {
    decodedToken = await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error("Erro na verifica\xE7\xE3o do token Firebase:", error);
    return res.status(401).json({ error: "Sess\xE3o inv\xE1lida ou expirada. Fa\xE7a login novamente." });
  }
  if (!decodedToken.email) {
    return res.status(401).json({ error: "N\xE3o autorizado: e-mail ausente no token." });
  }
  try {
    await ensureInitialSeed();
    const dbUser = await resolveUserRoleAndSync(
      decodedToken.uid,
      decodedToken.email,
      decodedToken.name || decodedToken.email.split("@")[0]
    );
    req.user = decodedToken;
    req.dbUser = dbUser;
    next();
  } catch (error) {
    console.error("Erro ao sincronizar perfil na sess\xE3o:", error);
    return res.status(500).json({ error: "Erro tempor\xE1rio ao validar seu perfil no servidor." });
  }
};
var requireArchitect = (req, res, next) => {
  const role = req.dbUser?.tipoConta;
  if (role !== "admin" && role !== "arquiteto") {
    return res.status(403).json({
      error: "Acesso restrito a arquitetos autorizados pelo escrit\xF3rio."
    });
  }
  next();
};
var requireAdmin = (req, res, next) => {
  if (req.dbUser?.tipoConta !== "admin") {
    return res.status(403).json({
      error: "Acesso restrito ao administrador do escrit\xF3rio."
    });
  }
  next();
};
var requireProjectAccess = async (req, res, next) => {
  try {
    const role = req.dbUser?.tipoConta;
    if (role === "admin" || role === "arquiteto") {
      return next();
    }
    const projectId = String(req.params.id || "");
    const ownerEmail = await getProjectOwnerEmail(projectId);
    if (!ownerEmail) {
      return res.status(404).json({ error: "Projeto n\xE3o encontrado." });
    }
    if (ownerEmail.toLowerCase() !== (req.dbUser?.email || "").toLowerCase()) {
      return res.status(403).json({
        error: "Acesso negado: esta obra n\xE3o est\xE1 vinculada ao seu e-mail."
      });
    }
    next();
  } catch (error) {
    console.error("Erro ao validar acesso ao projeto:", error);
    return res.status(500).json({ error: "Erro interno ao validar permiss\xF5es do projeto." });
  }
};

// src/serverApp.ts
dotenv.config();
var app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "2mb" }));
function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.ip || "127.0.0.1";
}
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});
app.post("/api/leads", async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.clientName || !body.clientEmail || !body.clientWhatsApp || !body.cityNeighborhood || body.aceitouLgpd !== true) {
      return res.status(400).json({
        error: "Dados obrigat\xF3rios ou consentimento LGPD n\xE3o informados."
      });
    }
    const created = await createLead({
      demandType: body.demandType || "Constru\xE7\xE3o Nova",
      cityNeighborhood: String(body.cityNeighborhood).slice(0, 140),
      propertyType: body.propertyType || "Terreno",
      inCondominium: Boolean(body.inCondominium),
      condominiumName: body.condominiumName ? String(body.condominiumName).slice(0, 120) : void 0,
      docsInHand: Array.isArray(body.docsInHand) ? body.docsInHand.map(String) : ["Nenhum ainda"],
      attachedFiles: Array.isArray(body.attachedFiles) ? body.attachedFiles.map(String) : [],
      estimatedAreaM2: Math.max(15, Number(body.estimatedAreaM2) || 200),
      investmentRange: String(body.investmentRange || "A definir"),
      clientName: String(body.clientName).slice(0, 120),
      clientEmail: String(body.clientEmail).slice(0, 160),
      clientWhatsApp: String(body.clientWhatsApp).slice(0, 40)
    });
    res.status(201).json(created);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao registrar briefing.";
    res.status(500).json({ error: message });
  }
});
app.get("/api/me", requireAuth, (req, res) => {
  res.json({
    user: req.dbUser,
    lgpdAccepted: Boolean(req.dbUser?.aceitouLgpdEm)
  });
});
app.post("/api/me/lgpd", requireAuth, async (req, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: "N\xE3o autenticado." });
    await acceptUserLgpd(req.dbUser.uid);
    res.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao registrar aceite.";
    res.status(500).json({ error: message });
  }
});
app.get("/api/team", requireAuth, requireArchitect, async (_req, res) => {
  try {
    const list = await getTeamAllowlist();
    res.json(list);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao listar equipe.";
    res.status(500).json({ error: message });
  }
});
app.post("/api/team", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { email, nomeCompleto, registroCau, perfil } = req.body || {};
    if (!email || !nomeCompleto || !String(email).includes("@")) {
      return res.status(400).json({ error: "Informe nome completo e e-mail v\xE1lido." });
    }
    const role = perfil === "admin" ? "admin" : "arquiteto";
    const created = await addTeamMember({
      email: String(email),
      nomeCompleto: String(nomeCompleto),
      registroCau: registroCau ? String(registroCau) : void 0,
      perfil: role
    });
    res.status(201).json(created);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao adicionar membro.";
    res.status(400).json({ error: message });
  }
});
app.patch("/api/team/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "ID inv\xE1lido." });
    }
    const list = await getTeamAllowlist();
    const target = list.find((m) => m.id === id);
    if (!target) {
      return res.status(404).json({ error: "Membro n\xE3o encontrado." });
    }
    if (target.email.toLowerCase() === req.dbUser?.email.toLowerCase() && (req.body?.ativo === false || req.body?.perfil === "arquiteto")) {
      return res.status(400).json({
        error: "Voc\xEA n\xE3o pode rebaixar ou desativar o pr\xF3prio acesso de administrador."
      });
    }
    const updates = {};
    if (req.body?.perfil === "admin" || req.body?.perfil === "arquiteto") {
      updates.perfil = req.body.perfil;
    }
    if (typeof req.body?.ativo === "boolean") {
      updates.ativo = req.body.ativo;
    }
    const updated = await updateTeamMember(id, updates);
    res.json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao atualizar permiss\xE3o.";
    res.status(500).json({ error: message });
  }
});
app.delete("/api/team/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "ID inv\xE1lido." });
    }
    const list = await getTeamAllowlist();
    const target = list.find((m) => m.id === id);
    if (target && target.email.toLowerCase() === req.dbUser?.email.toLowerCase()) {
      return res.status(400).json({
        error: "Voc\xEA n\xE3o pode remover o pr\xF3prio e-mail de administrador."
      });
    }
    await deleteTeamMember(id);
    res.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao remover membro.";
    res.status(500).json({ error: message });
  }
});
app.get("/api/leads", requireAuth, requireArchitect, async (_req, res) => {
  try {
    const data = await getAllLeads();
    res.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao buscar leads.";
    res.status(500).json({ error: message });
  }
});
app.patch("/api/leads/:id/viability", requireAuth, requireArchitect, async (req, res) => {
  try {
    const leadId = String(req.params.id);
    const updated = await updateLeadViabilityDb(leadId, req.body);
    if (!updated) return res.status(404).json({ error: "Lead n\xE3o encontrado." });
    res.json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao salvar viabilidade.";
    res.status(500).json({ error: message });
  }
});
app.post("/api/leads/:id/convert", requireAuth, requireArchitect, async (req, res) => {
  try {
    const leadId = String(req.params.id);
    const actorName = req.dbUser?.nome || "Arquiteto";
    const created = await convertLeadToProjectDb(
      leadId,
      actorName,
      getClientIp(req),
      req.body
    );
    if (!created) return res.status(404).json({ error: "Lead n\xE3o encontrado." });
    res.status(201).json(created);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao converter lead.";
    res.status(500).json({ error: message });
  }
});
app.get("/api/projects", requireAuth, async (req, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: "N\xE3o autenticado." });
    const data = await getProjectsForUser(req.dbUser);
    res.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao buscar projetos.";
    res.status(500).json({ error: message });
  }
});
app.patch(
  "/api/projects/:id/client-email",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const { clientEmail } = req.body || {};
      if (!clientEmail || !String(clientEmail).includes("@")) {
        return res.status(400).json({ error: "Informe um e-mail de cliente v\xE1lido." });
      }
      await updateProjectClientEmailDb(
        String(req.params.id),
        String(clientEmail),
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao vincular e-mail.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/stages/:stageKey/request-approval",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await requestStageApprovalDb(
        String(req.params.id),
        req.params.stageKey,
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Etapa n\xE3o encontrada." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao solicitar aprova\xE7\xE3o.";
      res.status(500).json({ error: message });
    }
  }
);
app.patch(
  "/api/projects/:id/stages/:stageKey/status",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await updateTechnicalStageStatusDb(
        String(req.params.id),
        req.params.stageKey,
        req.body.status,
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Etapa n\xE3o encontrada." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao atualizar etapa.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/stages/:stageKey/approve",
  requireAuth,
  requireProjectAccess,
  async (req, res) => {
    try {
      const isClient = req.dbUser?.tipoConta === "cliente";
      const log = await approveStageFormallyDb(
        String(req.params.id),
        req.params.stageKey,
        req.dbUser?.nome || "Cliente",
        isClient ? "Cliente" : "Arquiteto",
        getClientIp(req),
        req.body?.comment
      );
      if (!log) return res.status(404).json({ error: "Etapa n\xE3o encontrada." });
      res.json(log);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro na aprova\xE7\xE3o formal.";
      res.status(500).json({ error: message });
    }
  }
);
app.patch(
  "/api/projects/:id/legal/:organKey",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await updateLegalTrackStatusDb(
        String(req.params.id),
        req.params.organKey,
        req.body.status,
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req),
        req.body.protocolNumber
      );
      if (!ok) return res.status(404).json({ error: "\xD3rg\xE3o n\xE3o encontrado." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao atualizar trilha legal.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/client-docs/:docId/validate",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await validateClientDocDb(
        String(req.params.id),
        String(req.params.docId),
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Documento n\xE3o encontrado." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao validar documento.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/client-docs/:docId/reject",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const reason = String(req.body?.reason || "").trim();
      if (!reason) return res.status(400).json({ error: "Motivo da recusa \xE9 obrigat\xF3rio." });
      const ok = await rejectClientDocDb(
        String(req.params.id),
        String(req.params.docId),
        reason,
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Documento n\xE3o encontrado." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao recusar documento.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/client-docs/:docId/upload",
  requireAuth,
  requireProjectAccess,
  async (req, res) => {
    try {
      const fileName = String(req.body?.fileName || "").trim();
      if (!fileName) return res.status(400).json({ error: "Nome do arquivo \xE9 obrigat\xF3rio." });
      const isClient = req.dbUser?.tipoConta === "cliente";
      const ok = await clientUploadDocDb(
        String(req.params.id),
        String(req.params.docId),
        fileName,
        req.dbUser?.nome || "Cliente",
        isClient ? "Cliente" : "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Documento n\xE3o encontrado." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao registrar upload.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/deliverables",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const { title, category, stageKey, rrtNumber, isFinalDossier } = req.body || {};
      if (!title || !category) {
        return res.status(400).json({ error: "T\xEDtulo e categoria s\xE3o obrigat\xF3rios." });
      }
      await uploadStudioDeliverableDb(
        String(req.params.id),
        { title, category, stageKey, rrtNumber, isFinalDossier },
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      res.status(201).json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao subir vers\xE3o.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/protocols",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const { organ, protocolNumber, status } = req.body || {};
      if (!organ || !protocolNumber) {
        return res.status(400).json({ error: "\xD3rg\xE3o e n\xFAmero do protocolo s\xE3o obrigat\xF3rios." });
      }
      await addProtocolDb(
        String(req.params.id),
        { organ, protocolNumber, status: status || "Em An\xE1lise" },
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      res.status(201).json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao registrar protocolo.";
      res.status(500).json({ error: message });
    }
  }
);
app.patch(
  "/api/projects/:id/protocols/:protocolId",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await updateProtocolStatusDb(
        String(req.params.id),
        String(req.params.protocolId),
        req.body.status,
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Protocolo n\xE3o encontrado." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao atualizar protocolo.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/comunique-se",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const { organ, description, deadlineDays, requiresClientAction } = req.body || {};
      if (!organ || !description) {
        return res.status(400).json({ error: "\xD3rg\xE3o e descri\xE7\xE3o s\xE3o obrigat\xF3rios." });
      }
      await addComuniqueSeDb(
        String(req.params.id),
        {
          organ,
          description,
          deadlineDays: Math.max(1, Number(deadlineDays) || 10),
          requiresClientAction: Boolean(requiresClientAction)
        },
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      res.status(201).json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao registrar exig\xEAncia.";
      res.status(500).json({ error: message });
    }
  }
);
app.post(
  "/api/projects/:id/comunique-se/:comuniqueId/resolve",
  requireAuth,
  requireArchitect,
  async (req, res) => {
    try {
      const ok = await resolveComuniqueSeDb(
        String(req.params.id),
        String(req.params.comuniqueId),
        req.dbUser?.nome || "Arquiteto",
        getClientIp(req)
      );
      if (!ok) return res.status(404).json({ error: "Exig\xEAncia n\xE3o encontrada." });
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao responder exig\xEAncia.";
      res.status(500).json({ error: message });
    }
  }
);
var serverApp_default = app;
export {
  app,
  serverApp_default as default
};
