import { describe, expect, it } from "vitest";
import { buscarPropostas, filtrarPropostas, propostas } from "@/lib/proposal-details";
import { conversaoPor } from "@/lib/metrics";

describe("consulta das propostas", () => {
  it("preserva a identificação original da planilha", () => {
    expect(propostas).toHaveLength(1298);
    expect(propostas[0]).toMatchObject({ numero: "010", cliente: "Fausto Scholl", obra: "Barracão com Varanda", municipio: "Sorriso" });
  });
  it("mostra apenas as propostas da categoria e do ano selecionados", () => {
    const lista = propostas.filter((p) => p.ano === 2022);
    const filtradas = filtrarPropostas(lista, { campo: "categoria", nome: "Construção" });
    const total = conversaoPor(lista, (p) => p.categoria).find((p) => p.nome === "Construção")?.total;
    expect(filtradas.length).toBeGreaterThan(0);
    expect(filtradas).toHaveLength(total ?? -1);
    expect(filtradas.every((p) => p.ano === 2022 && p.categoria === "Construção")).toBe(true);
  });
  it("lista exatamente as 395 ganhas, excluindo abertas e perdidas", () => {
    const lista = filtrarPropostas(propostas, { resultado: "Ganhas" });
    expect(lista).toHaveLength(395);
    expect(lista.every((p) => ["Aceito", "Concluído"].includes(p.status))).toBe(true);
  });
  it("consulta os campos não informados e busca por código ou obra", () => {
    const lista = filtrarPropostas(propostas, { campo: "categoria", nome: "Não informado" });
    expect(lista.length).toBeGreaterThan(0);
    expect(lista.every((p) => p.categoria === null)).toBe(true);
    expect(buscarPropostas(propostas, "2022_010")[0]?.cliente).toBe("Fausto Scholl");
    expect(buscarPropostas(propostas, "barracao com varanda")[0]?.numero).toBe("010");
    expect(buscarPropostas(propostas, "obra inexistente xyz987")).toHaveLength(0);
  });
});