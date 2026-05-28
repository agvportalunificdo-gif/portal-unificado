export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  senha: string;
  tipo: "admin" | "aluno" | "responsavel";
  turma?: string;
  criadoEm: Date;
}