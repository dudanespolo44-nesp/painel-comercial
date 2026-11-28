import { describe, expect, it } from "vitest";
import { taxaConversao, prazoMedioDias } from "@/lib/metrics";

describe("métricas", () => {
  it("conversão ignora propostas em aberto", () => {
    expect(taxaConversao([{ status: "Aceito" }, { status: "Cancelado" }, { status: "Em andamento" }, { status: "Concluído" }])).toBeCloseTo(2 / 3);
  });
  it("prazo médio entre solicitação e entrega", () => {
    expect(prazoMedioDias([{ solicitacao: "2024-01-01", entrega: "2024-01-11" }, { solicitacao: "2024-01-01", entrega: null }])).toBe(10);
  });
});
