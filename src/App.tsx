import { useCallback, useMemo, useState, type DragEvent } from 'react'
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  ClipboardCheck,
  Cpu,
  Download,
  GripVertical,
  HardDrive,
  ListChecks,
  MonitorDown,
  Settings2,
  ShieldAlert,
  Shuffle,
  Siren,
  Trophy,
  Usb,
  UserRound,
  Wifi,
  X,
} from 'lucide-react'
import { Layout } from './components/Layout'
import { ReportCard } from './components/ReportCard'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ERROS_COMUNS, ETAPAS, ORDEM_CORRETA, ORDEM_INICIAL, QUIZ, type Etapa } from './data/roteiro'
import { ovaConfig } from './ova.config'

const TOTAL = ETAPAS.length

const ICONES = {
  backup: HardDrive,
  download: Download,
  usb: Usb,
  bios: Settings2,
  install: MonitorDown,
  driver: Cpu,
  user: UserRound,
  check: ClipboardCheck,
} as const

function IconeEtapa({ etapa, size = 15 }: { etapa: Etapa; size?: number }) {
  const Icone = ICONES[etapa.icone]
  return <Icone size={size} aria-hidden="true" />
}

export default function App() {
  const [order, setOrder] = useState<number[]>(ORDEM_INICIAL)
  const [checked, setChecked] = useState(false)
  const [tentativas, setTentativas] = useState(0)
  const [quizUnlocked, setQuizUnlocked] = useState(false)
  const [aberto, setAberto] = useState<number | null>(0)
  const [dragId, setDragId] = useState<number | null>(null)
  const [overId, setOverId] = useState<number | null>(null)
  const [anuncio, setAnuncio] = useState('')
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null])
  const [quizChecked, setQuizChecked] = useState(false)

  const acertos = useMemo(
    () => order.reduce((total, id, pos) => (id === ORDEM_CORRETA[pos] ? total + 1 : total), 0),
    [order],
  )
  const roteiroCerto = acertos === TOTAL
  const acertosQuiz = useMemo(
    () => QUIZ.reduce((total, pergunta, indice) => (answers[indice] === pergunta.correta ? total + 1 : total), 0),
    [answers],
  )
  const pontosRoteiro = checked && roteiroCerto ? 20 : 0
  const pontosQuiz = quizChecked ? acertosQuiz * 10 : 0
  const score = pontosRoteiro + pontosQuiz
  const completas = answers.every((valor) => valor !== null)

  const mover = useCallback((de: number, para: number) => {
    if (de === para) return
    setOrder((anterior) => {
      if (de < 0 || de >= anterior.length || para < 0 || para >= anterior.length) return anterior
      const proximo = [...anterior]
      const [item] = proximo.splice(de, 1)
      proximo.splice(para, 0, item)
      return proximo
    })
    setAnuncio('Ordem atualizada.')
  }, [])

  const moverEtapa = useCallback(
    (posicao: number, destino: number) => {
      const id = order[posicao]
      if (id === undefined) return
      mover(posicao, destino)
      setAnuncio(`${ETAPAS[id].titulo} movida para a posição ${destino + 1}.`)
    },
    [order, mover],
  )

  const verificar = useCallback(() => {
    setChecked(true)
    setQuizUnlocked(true)
    setTentativas((valor) => valor + 1)
  }, [])

  const embaralhar = () => {
    const copia = [...ORDEM_CORRETA]
    do {
      for (let i = copia.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copia[i], copia[j]] = [copia[j], copia[i]]
      }
    } while (copia.every((valor, indice) => valor === ORDEM_CORRETA[indice]))
    setOrder(copia)
    setChecked(false)
    setAnuncio('Cartões embaralhados. Verifique de novo quando terminar.')
  }

  const reiniciar = () => {
    setOrder(ORDEM_INICIAL)
    setChecked(false)
    setTentativas(0)
    setQuizUnlocked(false)
    setAnswers([null, null, null])
    setQuizChecked(false)
    setAberto(0)
    setDragId(null)
    setOverId(null)
    setAnuncio('Desafio reiniciado.')
  }

  const escolher = (indice: number, opcao: number) => {
    if (quizChecked) return
    setAnswers((anterior) => anterior.map((valor, i) => (i === indice ? opcao : valor)))
  }

  const aoIniciarArraste = (event: DragEvent<HTMLLIElement>, id: number) => {
    setDragId(id)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(id))
  }

  const aoSoltar = (event: DragEvent<HTMLLIElement>, posicao: number) => {
    event.preventDefault()
    const bruto = event.dataTransfer.getData('text/plain')
    const id = dragId ?? (bruto === '' ? null : Number(bruto))
    setDragId(null)
    setOverId(null)
    if (id === null || Number.isNaN(id)) return
    const origem = order.indexOf(id)
    if (origem === -1) return
    moverEtapa(origem, posicao)
  }

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Manutenção de Computadores · Sistemas Operacionais</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={50} />
          <span className="chip bg-slate-100 text-slate-700">
            <ListChecks size={13} aria-hidden="true" />
            {checked ? `${acertos}/${TOTAL} no lugar` : 'roteiro a montar'}
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-4">
          <Card>
            <SectionTitle
              icon={<ListChecks size={18} />}
              title="Monte o roteiro de formatação"
              hint="Arraste os cartões ou use as setas para colocar as 8 etapas na ordem de uma bancada segura."
            />

            <div className="grid grid-cols-3 gap-2">
              <StatBox label="Etapas" value={TOTAL} />
              <StatBox label="Na posição certa" value={checked ? `${acertos}` : '—'} tone={checked && roteiroCerto ? 'good' : 'default'} />
              <StatBox label="Verificações" value={tentativas} tone={tentativas > 0 ? 'warn' : 'default'} />
            </div>

            <div className="mt-3">
              <Progress value={checked ? acertos : 0} max={TOTAL} label="Etapas na posição certa" />
            </div>

            <div className="mt-3">
              <Hint>
                Dica de bancada: a primeira etapa protege o cliente e a última confirma a entrega. As etapas do meio
                preparam a mídia, o boot, o sistema, os drivers e a conta.
              </Hint>
            </div>

            <p className="sr-only" aria-live="polite">
              {anuncio}
            </p>

            <ol className="mt-4 space-y-2" aria-label="Etapas do roteiro — arraste ou use os botões para reordenar">
              {order.map((id, pos) => {
                const etapa = ETAPAS[id]
                const certo = id === ORDEM_CORRETA[pos]
                const estado = checked ? (certo ? 'ok' : 'erro') : 'neutro'
                const arrastando = dragId === id
                const alvo = overId === id && dragId !== null && dragId !== id
                const estilo =
                  estado === 'ok'
                    ? 'border-emerald-300 bg-emerald-50'
                    : estado === 'erro'
                      ? 'border-rose-300 bg-rose-50'
                      : 'border-slate-200 bg-white'
                return (
                  <li
                    key={id}
                    data-testid={`step-${id}`}
                    draggable
                    onDragStart={(event) => aoIniciarArraste(event, id)}
                    onDragOver={(event) => {
                      event.preventDefault()
                      event.dataTransfer.dropEffect = 'move'
                      if (overId !== id) setOverId(id)
                    }}
                    onDragLeave={() => setOverId((valor) => (valor === id ? null : valor))}
                    onDrop={(event) => aoSoltar(event, pos)}
                    onDragEnd={() => {
                      setDragId(null)
                      setOverId(null)
                    }}
                    className={`flex cursor-grab items-stretch gap-2 rounded-xl border p-2.5 shadow-sm transition active:cursor-grabbing ${estilo} ${
                      arrastando ? 'opacity-50 ring-2 ring-brand-300' : ''
                    } ${alvo ? 'ring-2 ring-brand-400' : ''}`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center self-start rounded-lg text-xs font-black ${
                        estado === 'ok'
                          ? 'bg-emerald-600 text-white'
                          : estado === 'erro'
                            ? 'bg-rose-600 text-white'
                            : 'bg-brand-600 text-white'
                      }`}
                      aria-hidden="true"
                    >
                      {estado === 'ok' ? <Check size={16} /> : estado === 'erro' ? <X size={16} /> : pos + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start gap-1.5">
                        <span className="mt-0.5 hidden shrink-0 text-slate-400 sm:block" aria-hidden="true">
                          <GripVertical size={14} />
                        </span>
                        <button
                          type="button"
                          onClick={() => setAberto(id)}
                          aria-expanded={aberto === id}
                          aria-controls={`ficha-etapa-${id}`}
                          className="min-w-0 flex-1 text-left text-[13px] font-extrabold leading-snug text-slate-900 underline-offset-2 hover:text-brand-700 hover:underline sm:text-sm"
                        >
                          <span className="mr-1 inline-flex align-[-2px] text-brand-600">
                            <IconeEtapa etapa={etapa} size={13} />
                          </span>
                          {etapa.titulo}
                        </button>
                      </div>

                      {estado === 'ok' ? (
                        <p className="mt-1 flex items-start gap-1 text-[11px] font-semibold leading-snug text-emerald-800">
                          <Check size={12} className="mt-0.5 shrink-0" aria-hidden="true" /> No lugar certo.
                        </p>
                      ) : null}

                      {estado === 'erro' ? (
                        <p className="mt-1 flex items-start gap-1 text-[11px] font-semibold leading-snug text-rose-800">
                          <CircleAlert size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <span>
                            {etapa.risco}{' '}
                            <span className="font-bold text-rose-900">
                              (está na {pos + 1}ª, deveria ser a {id + 1}ª)
                            </span>
                          </span>
                        </p>
                      ) : null}

                      {estado === 'neutro' ? (
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">{etapa.resumo}</p>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-col justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => moverEtapa(pos, pos - 1)}
                        disabled={pos === 0}
                        data-testid={`up-${id}`}
                        aria-label={`Mover ${etapa.titulo} para cima`}
                        className="grid h-7 w-7 place-items-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronUp size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moverEtapa(pos, pos + 1)}
                        disabled={pos === TOTAL - 1}
                        data-testid={`down-${id}`}
                        aria-label={`Mover ${etapa.titulo} para baixo`}
                        className="grid h-7 w-7 place-items-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="mt-4 flex flex-wrap gap-2">
              <PrimaryButton onClick={verificar} className="min-w-0 flex-1 sm:flex-none">
                <ClipboardCheck size={16} aria-hidden="true" /> Verificar roteiro
              </PrimaryButton>
              <GhostButton onClick={embaralhar}>
                <Shuffle size={16} aria-hidden="true" /> Embaralhar
              </GhostButton>
            </div>

            {checked ? (
              <div className="mt-3">
                {roteiroCerto ? (
                  <Feedback status="correct" title={`Roteiro perfeito! ${pontosRoteiro > 0 ? '+20 pontos' : ''}`}>
                    As oito etapas estão na ordem segura da bancada: backup, preparação, boot, instalação, drivers,
                    conta e entrega testada. O quiz está liberado na coluna do desafio.
                  </Feedback>
                ) : (
                  <Feedback
                    status="wrong"
                    title={`${acertos} de ${TOTAL} etapas na posição certa`}
                  >
                    As etapas vermelhas mostram o que acontece se você seguir essa ordem. Leia a consequência, use as
                    setas para trocar de lugar e clique em <span className="font-bold">Verificar roteiro</span> de novo.
                  </Feedback>
                )}
              </div>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-center text-[11px] font-semibold text-slate-500">
                Monte a ordem e clique em <span className="font-bold text-slate-700">Verificar roteiro</span> para ver o
                que acontece em cada posição.
              </p>
            )}
          </Card>

          <Card>
            <SectionTitle
              icon={<Trophy size={18} />}
              title="Quiz do técnico"
              hint="Três perguntas liberadas depois da primeira verificação do roteiro."
            />
            {!quizUnlocked ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-5 text-center">
                <p className="text-xs font-semibold text-slate-500">
                  Verifique o roteiro ao menos uma vez para liberar as três perguntas.
                </p>
                <GhostButton onClick={verificar} className="mt-3">
                  <ClipboardCheck size={16} aria-hidden="true" /> Verificar agora
                </GhostButton>
              </div>
            ) : (
              <div className="space-y-4">
                {QUIZ.map((pergunta, indice) => (
                  <fieldset key={pergunta.pergunta}>
                    <legend className="text-sm font-extrabold text-slate-800">
                      {indice + 1}. {pergunta.pergunta}
                    </legend>
                    <div className="mt-2 grid gap-1.5">
                      {pergunta.opcoes.map((opcao, opcaoIndice) => {
                        const marcada = answers[indice] === opcaoIndice
                        const certa = pergunta.correta === opcaoIndice
                        const estilo = quizChecked
                          ? certa
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : marcada
                              ? 'border-rose-300 bg-rose-50 text-rose-800'
                              : 'border-slate-200 bg-white text-slate-500'
                          : marcada
                            ? 'border-brand-400 bg-brand-50 text-brand-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:bg-brand-50/60'
                        return (
                          <button
                            key={opcao}
                            type="button"
                            onClick={() => escolher(indice, opcaoIndice)}
                            aria-pressed={marcada}
                            disabled={quizChecked}
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition disabled:cursor-default ${estilo}`}
                          >
                            {opcao}
                            {quizChecked && certa ? ' ✓' : quizChecked && marcada ? ' ✗' : ''}
                          </button>
                        )
                      })}
                    </div>
                    {quizChecked ? (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{pergunta.explicacao}</p>
                    ) : null}
                  </fieldset>
                ))}

                {!quizChecked ? (
                  <PrimaryButton onClick={() => setQuizChecked(true)} disabled={!completas} className="w-full">
                    Conferir respostas
                  </PrimaryButton>
                ) : (
                  <Feedback status={acertosQuiz === QUIZ.length ? 'correct' : acertosQuiz >= 2 ? 'info' : 'wrong'}>
                    Você acertou {acertosQuiz} de {QUIZ.length} (+{pontosQuiz} pontos).{' '}
                    {acertosQuiz === QUIZ.length
                      ? 'Atendimento de técnico experiente!'
                      : 'Releia as fichas das etapas e reinicie o desafio para tentar de novo.'}
                  </Feedback>
                )}
              </div>
            )}
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <SectionTitle
              icon={<BookOpen size={18} />}
              title="Fichas das etapas"
              hint="Toque em uma etapa para ver por que ela fica nesse ponto e quais erros evitar."
            />
            <div className="space-y-2">
              {order.map((id, pos) => {
                const etapa = ETAPAS[id]
                const exposta = aberto === id
                const certo = id === ORDEM_CORRETA[pos]
                return (
                  <div
                    key={id}
                    id={`ficha-etapa-${id}`}
                    className={`overflow-hidden rounded-xl border transition ${
                      exposta ? 'border-brand-300 bg-brand-50/40' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setAberto(exposta ? null : id)}
                      aria-expanded={exposta}
                      aria-controls={`ficha-conteudo-${id}`}
                      className="flex w-full items-center gap-2 px-3 py-2.5 text-left"
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-[11px] font-black ${
                          checked ? (certo ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white') : 'bg-slate-200 text-slate-700'
                        }`}
                        aria-hidden="true"
                      >
                        {checked ? certo ? <Check size={13} /> : <X size={13} /> : pos + 1}
                      </span>
                      <span className="min-w-0 flex-1 text-xs font-extrabold leading-snug text-slate-800">
                        {etapa.titulo}
                      </span>
                      {exposta ? (
                        <ChevronUp size={15} className="shrink-0 text-brand-600" aria-hidden="true" />
                      ) : (
                        <ChevronDown size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                    </button>

                    {exposta ? (
                      <div id={`ficha-conteudo-${id}`} className="animate-pop space-y-2 border-t border-brand-100 px-3 pb-3 pt-2">
                        <p className="text-[11px] leading-relaxed text-slate-600">
                          <span className="font-extrabold text-slate-800">Por que aqui: </span>
                          {etapa.porque}
                        </p>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-rose-700">Erros comuns</p>
                          <ul className="mt-1 space-y-1">
                            {etapa.erros.map((erro) => (
                              <li key={erro} className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-700">
                                <Siren size={12} className="mt-0.5 shrink-0 text-rose-500" aria-hidden="true" />
                                {erro}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={<ShieldAlert size={18} />}
              title="Erros comuns na bancada"
              hint="Quatro tropeços que aparecem em quase todo atendimento de formatação."
            />
            <ul className="space-y-2">
              {ERROS_COMUNS.map((item) => (
                <li key={item.titulo} className="rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-rose-900">
                    <Siren size={13} aria-hidden="true" /> {item.titulo}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-rose-900/80">{item.texto}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-sky-50 px-3 py-2 text-[11px] font-semibold text-sky-900">
              <Wifi size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Antes de devolver o equipamento, teste internet, som, vídeo e a restauração dos arquivos do cliente.
            </p>
          </Card>
        </div>
      </div>

      <ReportCard order={order} checked={checked} acertos={acertos} score={score} />
    </Layout>
  )
}
