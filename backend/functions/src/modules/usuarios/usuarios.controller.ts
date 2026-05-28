import { Request, Response } from "express";
import { UsuariosService } from "./usuarios.service";

export class UsuariosController {

  static async listar(req: Request, res: Response) {

    try {

      const usuarios = await UsuariosService.listar();

      return res.status(200).json({
        success: true,
        data: usuarios
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Erro ao listar usuários",
        error
      });

    }

  }

  static async criar(req: Request, res: Response) {

    try {

      const usuario = await UsuariosService.criar(req.body);

      return res.status(201).json({
        success: true,
        data: usuario
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Erro ao criar usuário",
        error
      });

    }

  }

  static async atualizar(req: Request, res: Response) {

    try {

      const { id } = req.params;

      await UsuariosService.atualizar(id, req.body);

      return res.status(200).json({
        success: true,
        message: "Usuário atualizado com sucesso"
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Erro ao atualizar usuário",
        error
      });

    }

  }

  static async remover(req: Request, res: Response) {

    try {

      const { id } = req.params;

      await UsuariosService.remover(id);

      return res.status(200).json({
        success: true,
        message: "Usuário removido com sucesso"
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Erro ao remover usuário",
        error
      });

    }

  }

}