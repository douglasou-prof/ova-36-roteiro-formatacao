export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 36,
  slug: "ova-36-roteiro-formatacao",
  titulo: "Roteiro de Formatação — Checklist do Técnico",
  tituloCurto: "Roteiro de Formatação",
  subtitulo: "Ordene as etapas da formatação e veja a consequência de cada passo fora do lugar.",
  disciplina: "Manutenção de Computadores",
  disciplinasVinculadas: ["Manutenção de Computadores", "Sistemas Operacionais"],
  descricao:
    "Checklist interativo com as etapas de backup, mídia bootável, configuração da BIOS/UEFI, instalação do sistema, drivers, usuário, atualizações e restauração dos arquivos, com explicação das consequências de cada etapa fora de ordem e relatório final de atendimento.",
  objetivos: [
    "Ordenar corretamente as etapas de formatação e reinstalação.",
    "Explicar o risco de executar uma etapa antes do momento adequado.",
    "Registrar um atendimento técnico com informações relevantes.",
    "Relacionar a formatação aos cuidados com os dados do cliente.",
  ],
  publico: 'Estudantes dos cursos de informática',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-36-roteiro-formatacao",
}
