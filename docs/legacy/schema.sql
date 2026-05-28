-- ========================================
-- BANCO (execute separadamente)
-- ========================================
-- CREATE DATABASE agv;
-- \c agv;


-- ========================================
-- EXTENSÃO PARA UUID (necessário para sessões/JWT)
-- ========================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ========================================
-- TABELA: users
-- ========================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,

    nome VARCHAR(100) NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    -- Papel do usuário
    tipo VARCHAR(20) NOT NULL
    CHECK (tipo IN ('admin', 'aluno', 'responsavel')),

    -- Segurança de senha (compatível com SHA256 e bcrypt)
    password_hash TEXT NOT NULL,

    -- Campo preparado para hash moderno (bcrypt)
    password_alg VARCHAR(20) DEFAULT 'sha256',

    -- Controle de conta
    ativo BOOLEAN DEFAULT TRUE,

    -- Auditoria
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ========================================
-- TABELA: sessions (modelo atual do seu sistema)
-- ========================================
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id INT NOT NULL,

    expires_at BIGINT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_sessions_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);


-- ========================================
-- TABELA: auth_tokens (preparação para JWT)
-- ========================================
CREATE TABLE auth_tokens (
    id SERIAL PRIMARY KEY,

    user_id INT NOT NULL,

    token TEXT NOT NULL,

    expires_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_tokens_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);


-- ========================================
-- ÍNDICES (performance)
-- ========================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_tokens_user_id ON auth_tokens(user_id);


-- ========================================
-- TRIGGER: atualizar updated_at automaticamente
-- ========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = CURRENT_TIMESTAMP;
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_users
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();


-- ========================================
-- USUÁRIOS INICIAIS (opcional)
-- ========================================
-- OBS: hashes fictícios (substituir via API depois)

INSERT INTO users (nome, email, tipo, password_hash)
VALUES
('Administrador', 'admin@agv.com', 'admin', 'hash_exemplo'),
('Aluno Teste', 'aluno@agv.com', 'aluno', 'hash_exemplo');
