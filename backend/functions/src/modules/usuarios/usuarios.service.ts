import { db } from "../../core/firebase";
import { Usuario } from "./usuarios.model";

const colecao = db.collection("usuarios");

export class UsuariosService {

  static async listar(): Promise<Usuario[]> {
    const snapshot = await colecao.get();

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Usuario[];
  }

  static async criar(usuario: Usuario): Promise<Usuario> {

    const novoUsuario = {
      ...usuario,
      criadoEm: new Date()
    };

    const docRef = await colecao.add(novoUsuario);

    return {
      id: docRef.id,
      ...novoUsuario
    };
  }

  static async atualizar(
    id: string,
    dados: Partial<Usuario>
  ): Promise<void> {

    await colecao.doc(id).update(dados);

  }

  static async remover(id: string): Promise<void> {

    await colecao.doc(id).delete();

  }

}