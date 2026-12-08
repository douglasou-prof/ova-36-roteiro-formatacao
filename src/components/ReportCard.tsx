import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ClipboardCopy, Eraser, FileText, LoaderCircle, Printer } from 'lucide-react'
import { Card, Feedback, GhostButton, PrimaryButton, SectionTitle } from './ui'
import { ETAPAS, ORDEM_CORRETA } from '../data/roteiro'

type Props = {
  order: number[]
  checked: boolean
  acertos: number
  score: number
}

const SISTEMAS = ['Windows 11', 'Windows 10', 'Ubuntu 24.04 LTS', 'Linux Mint', 'Outro (Linux/Windows)']

const campo =
  'w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-200'

async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto)
      return true
    }
  } catch {
    /* segue para o fallback */
  }
  try {
    const area = document.createElement('textarea')
    area.value = texto
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '0'
    area.style.left = '-9999px'
    document.body.appendChild(area)
    area.select()
    area.setSelectionRange(0, area.value.length)
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function ReportCard({ order, checked, acertos, score }: Props) {
  const [cliente, setCliente] = useState('')
  const [equipamento, setEquipamento] = useState('')
  const [sistema, setSistema] = useState('')
  const [backup, setBackup] = useState<'sim' | 'nao' | ''>('')
  const [observacoes, setObservacoes] = useState('')
  const [copiado, setCopiado] = useState<'ok' | 'erro' | null>(null)
  const [copiando, setCopiando] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const texto = useMemo(() => {
    const data = new Date().toLocaleDateString('pt-BR')
    const linhas = [
      'RELATÓRIO DE ATENDIMENTO TÉCNICO — FORMATAÇÃO',
      `Data: ${data}`,
      '',
      `Cliente: ${cliente.trim() || '(não informado)'}`,
      `Equipamento: ${equipamento.trim() || '(não informado)'}`,
      `Sistema instalado: ${sistema || '(não informado)'}`,
      `Backup realizado: ${backup === 'sim' ? 'Sim' : backup === 'nao' ? 'Não' : '(não informado)'}`,
      `Observações: ${observacoes.trim() || 'Nenhuma.'}`,
      '',
      'Checklist executado (ordem montada no desafio):',
      ...order.map((id, pos) => {
        const certo = id === ORDEM_CORRETA[pos]
        const marca = checked ? (certo ? 'OK' : 'FORA DE ORDEM') : 'a conferir'
        return `${pos + 1}. ${ETAPAS[id].titulo} [${marca}]`
      }),
      '',
      `Roteiro: ${checked ? `${acertos}/8 etapas na posição correta.` : 'ainda não verificado.'}`,
      `Desempenho no OVA: ${score}/50 pontos.`,
      '',
      'Técnico(a) responsável — Manutenção de Computadores / IFPR',
    ]
    return linhas.join('\n')
  }, [cliente, equipamento, sistema, backup, observacoes, order, checked, acertos, score])

  const limpar = () => {
    setCliente('')
    setEquipamento('')
    setSistema('')
    setBackup('')
    setObservacoes('')
    setCopiado(null)
  }

  const aoCopiar = async () => {
    setCopiando(true)
    const ok = await copiarTexto(texto)
    setCopiando(false)
    setCopiado(ok ? 'ok' : 'erro')
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopiado(null), 3500)
  }

  return (
    <Card className="mt-4">
      <SectionTitle
        icon={<FileText size={18} />}
        title="Relatório de atendimento"
        hint="Preencha os dados da bancada e gere o resumo para colar no sistema da escola ou no caderno."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault()
            void aoCopiar()
          }}
        >
          <div>
            <label htmlFor="rel-cliente" className="mb-1 block text-xs font-extrabold text-slate-700">
              Nome do cliente
            </label>
            <input
              id="rel-cliente"
              value={cliente}
              onChange={(event) => setCliente(event.target.value)}
              placeholder="Ex.: Maria Souza — Laboratório 2"
              className={campo}
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="rel-equipamento" className="mb-1 block text-xs font-extrabold text-slate-700">
              Equipamento
            </label>
            <input
              id="rel-equipamento"
              value={equipamento}
              onChange={(event) => setEquipamento(event.target.value)}
              placeholder="Ex.: Notebook Dell Inspiron 15, i5, 8 GB, SSD 480 GB"
              className={campo}
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="rel-sistema" className="mb-1 block text-xs font-extrabold text-slate-700">
              Sistema instalado
            </label>
            <select
              id="rel-sistema"
              value={sistema}
              onChange={(event) => setSistema(event.target.value)}
              className={campo}
            >
              <option value="">Selecione o sistema</option>
              {SISTEMAS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-1 text-xs font-extrabold text-slate-700">Backup realizado?</legend>
            <div className="flex gap-2">
              {(['sim', 'nao'] as const).map((valor) => (
                <button
                  key={valor}
                  type="button"
                  onClick={() => setBackup(valor)}
                  aria-pressed={backup === valor}
                  className={`flex-1 rounded-xl border px-3 py-2 text-sm font-bold transition ${
                    backup === valor
                      ? valor === 'sim'
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                        : 'border-rose-400 bg-rose-50 text-rose-800'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50'
                  }`}
                >
                  {valor === 'sim' ? 'Sim' : 'Não'}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="rel-obs" className="mb-1 block text-xs font-extrabold text-slate-700">
              Observações
            </label>
            <textarea
              id="rel-obs"
              value={observacoes}
              onChange={(event) => setObservacoes(event.target.value)}
              rows={3}
              placeholder="Ex.: HD substituído por SSD; cliente avisado sobre a senha da conta."
              className={`${campo} resize-y`}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <PrimaryButton type="submit" className="min-w-0 flex-1 sm:flex-none">
              {copiando ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <ClipboardCopy size={16} aria-hidden="true" />}
              Copiar relatório
            </PrimaryButton>
            <GhostButton type="button" onClick={limpar}>
              <Eraser size={16} aria-hidden="true" /> Limpar
            </GhostButton>
          </div>

          {copiado ? (
            <Feedback status={copiado === 'ok' ? 'correct' : 'wrong'} title={copiado === 'ok' ? 'Relatório copiado!' : 'Não foi possível copiar'}>
              {copiado === 'ok'
                ? 'Cole o texto no e-mail, no caderno digital ou no sistema de chamados da escola.'
                : 'Selecione o texto do resumo ao lado e use Ctrl+C (ou mantenha pressionado no celular) para copiar.'}
            </Feedback>
          ) : null}
        </form>

        <div className="min-w-0">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
              <Printer size={14} aria-hidden="true" /> Resumo gerado
            </span>
            <span className="chip bg-slate-100 text-[10px] text-slate-600">
              <Check size={12} aria-hidden="true" /> atualiza sozinho
            </span>
          </div>
          <pre
            aria-label="Resumo do relatório de atendimento"
            className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-emerald-100 sm:text-xs"
          >
            {texto}
          </pre>
        </div>
      </div>
    </Card>
  )
}
