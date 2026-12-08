export type Etapa = {
  id: number
  titulo: string
  resumo: string
  porque: string
  risco: string
  erros: string[]
  icone: 'backup' | 'download' | 'usb' | 'bios' | 'install' | 'driver' | 'user' | 'check'
}

/** Sequência correta do roteiro (índice = posição esperada). */
export const ETAPAS: Etapa[] = [
  {
    id: 0,
    titulo: 'Backup dos arquivos do cliente',
    resumo: 'Copie documentos, fotos e favoritos para um HD externo ou para a nuvem antes de tocar no disco.',
    porque:
      'A formatação apaga tudo o que está no disco. O backup é a única etapa que não tem como ser refeita depois, por isso vem sempre primeiro.',
    risco: 'Formatar antes do backup apaga fotos, trabalhos e documentos do cliente sem volta.',
    erros: ['Copiar só a pasta Documentos e esquecer Downloads e a Área de Trabalho.', 'Não abrir o backup em outra máquina para conferir se ele está íntegro.'],
    icone: 'backup',
  },
  {
    id: 1,
    titulo: 'Verificar requisitos e baixar drivers',
    resumo: 'Confira se o equipamento suporta o sistema e baixe os drivers do site do fabricante antes de formatar.',
    porque:
      'Depois da instalação a máquina pode ficar sem Wi-Fi nem rede. Com os drivers já baixados, o técnico não depende da internet do cliente.',
    risco: 'Sem os drivers baixados antes, o técnico pode ficar sem rede nem Wi-Fi logo depois da instalação.',
    erros: ['Deixar para baixar drivers depois, já sem internet na máquina.', 'Ignorar se o processador e o sistema são de 32 ou 64 bits.'],
    icone: 'download',
  },
  {
    id: 2,
    titulo: 'Criar mídia de instalação bootável',
    resumo: 'Grave a ISO mais recente em um pendrive com Rufus ou Ventoy e confira o hash do arquivo.',
    porque:
      'Sem uma mídia bootável e atualizada não existe instalação. A versão recente já traz as correções de segurança do sistema.',
    risco: 'Usar mídia desatualizada traz falhas na instalação e deixa o sistema sem as correções mais novas.',
    erros: ['Usar ISO baixada de site não oficial ou "otimizada".', 'Criar a mídia sem conferir o hash da ISO baixada.'],
    icone: 'usb',
  },
  {
    id: 3,
    titulo: 'Ajustar BIOS/UEFI (boot, Secure Boot, UEFI/Legacy)',
    resumo: 'Coloque o pendrive como primeiro da fila de boot e escolha UEFI ou Legacy conforme a mídia criada.',
    porque:
      'O firmware decide de onde o computador inicia. Se o pendrive não estiver na frente da fila, o PC ignora a mídia.',
    risco: 'Sem ajustar o boot, o PC não inicia pela mídia e continua travado no sistema antigo.',
    erros: ['Deixar o Secure Boot ligado com uma mídia sem assinatura.', 'Não ativar o modo AHCI/RAID correto para o disco.'],
    icone: 'bios',
  },
  {
    id: 4,
    titulo: 'Instalar o sistema operacional',
    resumo: 'Inicie a instalação, escolha o disco certo e formate apenas as partições necessárias.',
    porque:
      'A instalação é o centro do serviço: só faz sentido depois do backup, da mídia pronta e do boot configurado.',
    risco: 'Instalar o sistema antes de mídia e boot prontos costuma falhar no meio e deixa o disco pela metade.',
    erros: ['Escolher o HD errado na lista de discos.', 'Apagar a partição de recuperação sem necessidade.'],
    icone: 'install',
  },
  {
    id: 5,
    titulo: 'Instalar drivers e atualizações',
    resumo: 'Instale chipset, vídeo e rede, depois rode o Windows Update ou o apt update && apt upgrade.',
    porque:
      'Drivers e atualizações corrigem falhas e liberam o hardware. Só é possível instalá-los quando o sistema já existe.',
    risco: 'Instalar drivers antes do sistema não funciona: não há onde instalá-los.',
    erros: ['Usar "atualizadores de driver" baixados na internet.', 'Interromper as atualizações no meio do processo.'],
    icone: 'driver',
  },
  {
    id: 6,
    titulo: 'Criar usuário/conta e ajustes básicos',
    resumo: 'Crie a conta do cliente, defina senha, idioma, fuso horário e preferências essenciais.',
    porque:
      'Com drivers e atualizações prontos, o perfil do cliente já nasce completo e sem retrabalho de configuração.',
    risco: 'Criar o usuário antes de drivers e atualizações gera perfil incompleto e ajustes a refazer.',
    erros: ['Deixar a conta sem senha ou com senha genérica.', 'Esquecer de ajustar idioma e fuso horário.'],
    icone: 'user',
  },
  {
    id: 7,
    titulo: 'Restaurar backup e validar funcionamento',
    resumo: 'Devolva os arquivos do cliente e teste internet, som, vídeo e antivírus antes de entregar.',
    porque:
      'A entrega só acontece quando os dados do cliente voltaram e o equipamento foi testado em todas as funções básicas.',
    risco: 'Entregar sem restaurar e testar deixa o cliente sem os próprios arquivos e sem antivírus.',
    erros: ['Deixar o cliente sem antivírus ativo e atualizado.', 'Restaurar os arquivos sem conferir o espaço livre no disco.'],
    icone: 'check',
  },
]

export const ORDEM_CORRETA = ETAPAS.map((etapa) => etapa.id)

/** Ordem inicial embaralhada (fixa) para o estudante reorganizar. */
export const ORDEM_INICIAL = [2, 0, 5, 1, 7, 3, 6, 4]

export const ERROS_COMUNS = [
  {
    titulo: 'Esquecer o backup',
    texto: 'É o único erro que não tem conserto: depois de formatar, os arquivos do cliente não voltam.',
  },
  {
    titulo: 'Usar mídia desatualizada',
    texto: 'ISO antiga instala um sistema com falhas conhecidas e força atualizações gigantes depois.',
  },
  {
    titulo: 'Não ativar o AHCI/RAID correto',
    texto: 'Com o controlador errado o disco não aparece na instalação ou o PC não conclui o boot.',
  },
  {
    titulo: 'Deixar o cliente sem antivírus',
    texto: 'A máquina volta infectada e o serviço é refeito. Instale e atualize a proteção antes da entrega.',
  },
] as const

export type Pergunta = {
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

export const QUIZ: Pergunta[] = [
  {
    pergunta: 'Por que o backup deve ser a primeira etapa da formatação?',
    opcoes: [
      'Porque a formatação apaga os arquivos do cliente e não há como recuperá-los depois.',
      'Porque com backup a instalação do sistema fica mais rápida.',
      'Porque sem backup o pendrive não dá boot.',
    ],
    correta: 0,
    explicacao: 'O backup é a única etapa irreversível: se o disco for formatado antes, os dados do cliente se perdem.',
  },
  {
    pergunta: 'O pendrive está pronto, mas o PC continua iniciando o sistema antigo. O que faltou?',
    opcoes: [
      'Instalar o antivírus antes da instalação.',
      'Ajustar a ordem de boot (e o modo UEFI/Legacy) na BIOS/UEFI.',
      'Criar a conta do cliente antes do sistema.',
    ],
    correta: 1,
    explicacao: 'Sem o pendrive como primeira opção de boot — e com o modo de firmware compatível — o PC ignora a mídia.',
  },
  {
    pergunta: 'Depois de instalar o sistema operacional, qual sequência é a mais segura?',
    opcoes: [
      'Criar usuário, restaurar backup e deixar as atualizações para depois.',
      'Restaurar o backup antes dos drivers para ganhar tempo.',
      'Instalar drivers e atualizações, criar o usuário e, por fim, restaurar o backup.',
    ],
    correta: 2,
    explicacao: 'Drivers e atualizações primeiro garantem hardware funcionando; com o usuário pronto, o backup é restaurado e testado.',
  },
]
