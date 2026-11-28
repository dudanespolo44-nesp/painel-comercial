import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { buscarPropostas, type PropostaDetalhada } from "@/lib/proposal-details";

const TAMANHO = 25;

export function ProposalList({ titulo, lista, ano, onClose }: {
  titulo: string; lista: PropostaDetalhada[]; ano: number | undefined; onClose: () => void;
}) {
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(0);
  const filtradas = useMemo(() => buscarPropostas(lista, busca), [lista, busca]);
  const paginas = Math.max(1, Math.ceil(filtradas.length / TAMANHO));
  const atual = Math.min(pagina, paginas - 1);
  const inicio = atual * TAMANHO;
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl flex-col overflow-hidden rounded-lg p-4 sm:p-6">
        <DialogHeader className="shrink-0 pr-8 text-left">
          <DialogTitle className="break-words leading-snug">{titulo}</DialogTitle>
          <DialogDescription>{lista.length.toLocaleString("pt-BR")} propostas · {ano ?? "Todos os anos"}</DialogDescription>
        </DialogHeader>
        <div className="relative shrink-0">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" aria-hidden="true" />
          <Input aria-label="Buscar propostas" placeholder="Buscar proposta, cliente ou obra…" className="pl-9" value={busca}
            onChange={(e) => { setBusca(e.target.value); setPagina(0); }} />
        </div>
        <div className="min-h-0 overflow-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="sticky top-0 bg-background text-xs text-muted-foreground">
              <tr>{["Proposta", "Cliente / Obra", "Situação", "Categoria / Segmento", "Local", "Orçamentista"].map((t) => <th key={t} className="px-3 py-3 font-medium">{t}</th>)}</tr>
            </thead>
            <tbody>
              {filtradas.slice(inicio, inicio + TAMANHO).map((p) => (
                <tr key={p.id} className="border-t border-border align-top">
                  <td className="whitespace-nowrap px-3 py-3 font-mono">{p.numero ? `${String(p.ano).slice(-2)}_${p.numero}` : "Não informado"}</td>
                  <td className="min-w-56 max-w-80 break-words px-3 py-3"><span className="font-medium">{p.cliente}</span><p className="mt-1 text-xs text-muted-foreground">{p.obra ?? "Obra não informada"}</p></td>
                  <td className="px-3 py-3">{p.status}</td>
                  <td className="px-3 py-3">{p.categoria ?? "Não informado"}<p className="mt-1 text-xs text-muted-foreground">{p.segmento ?? "Não informado"}</p></td>
                  <td className="px-3 py-3">{[p.municipio, p.estado].filter(Boolean).join(" / ") || "Não informado"}</td>
                  <td className="px-3 py-3">{p.orcamentista}</td>
                </tr>
              ))}
              {filtradas.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">Nenhuma proposta encontrada.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground" role="status">{filtradas.length ? `${inicio + 1}–${Math.min(inicio + TAMANHO, filtradas.length)}` : "0"} de {filtradas.length.toLocaleString("pt-BR")} propostas</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Página anterior" title="Página anterior" disabled={atual === 0} onClick={() => setPagina(atual - 1)}><ChevronLeft /></Button>
            <span className="text-xs">{atual + 1} / {paginas}</span>
            <Button variant="outline" size="icon" aria-label="Próxima página" title="Próxima página" disabled={atual + 1 >= paginas} onClick={() => setPagina(atual + 1)}><ChevronRight /></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}