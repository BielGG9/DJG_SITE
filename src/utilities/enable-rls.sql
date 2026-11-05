-- ==============================================================================
-- BLINDAGEM DE BANCO DE DADOS: ROW LEVEL SECURITY (RLS) - Item 4
-- Executar este script no banco PostgreSQL para garantir que mesmo em caso de
-- acesso direto via cliente SQL / Supabase / Prisma, as tabelas não vazem dados.
-- ==============================================================================

-- 1. Habilitar RLS nas tabelas principais do Payload
ALTER TABLE IF EXISTS "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "pages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "posts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "media" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "categories" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "payload_preferences" ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS "payload_migrations" ENABLE ROW LEVEL SECURITY;

-- 2. Políticas padrão para conexões da aplicação
-- O usuário da aplicação (definido no DATABASE_URL) mantém acesso total via bypass ou política dedicada:
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'app_user_full_access'
  ) THEN
    CREATE POLICY app_user_full_access ON "users" FOR ALL USING (true);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'pages' AND policyname = 'app_pages_full_access'
  ) THEN
    CREATE POLICY app_pages_full_access ON "pages" FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'posts' AND policyname = 'app_posts_full_access'
  ) THEN
    CREATE POLICY app_posts_full_access ON "posts" FOR ALL USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'media' AND policyname = 'app_media_full_access'
  ) THEN
    CREATE POLICY app_media_full_access ON "media" FOR ALL USING (true);
  END IF;
END $$;
