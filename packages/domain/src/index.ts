export type Episode = Readonly<{id:string;position:number;title:string;description:string}>;
export const episodes: readonly Episode[] = Object.freeze([
  {
    "id": "ep01",
    "position": 1,
    "title": "The Awakening",
    "description": "Compreender a própria realidade financeira."
  },
  {
    "id": "ep02",
    "position": 2,
    "title": "The Rules",
    "description": "Descobrir como o dinheiro circula."
  },
  {
    "id": "ep03",
    "position": 3,
    "title": "Hidden Opportunities",
    "description": "Identificar oportunidades económicas."
  },
  {
    "id": "ep04",
    "position": 4,
    "title": "Starting From Zero",
    "description": "Explorar negócios com poucos recursos."
  },
  {
    "id": "ep05",
    "position": 5,
    "title": "The Art of Selling",
    "description": "Vendas, negociação e relações."
  },
  {
    "id": "ep06",
    "position": 6,
    "title": "The Digital Advantage",
    "description": "Tecnologia e inteligência artificial."
  },
  {
    "id": "ep07",
    "position": 7,
    "title": "The Business World",
    "description": "Descobrir modelos de negócio."
  },
  {
    "id": "ep08",
    "position": 8,
    "title": "The Money Mindset",
    "description": "Disciplina e pensamento económico."
  },
  {
    "id": "ep09",
    "position": 9,
    "title": "Your Next Move",
    "description": "Escolher uma direcção e agir."
  }
].map(e=>Object.freeze(e)));
export * from './access.ts';
