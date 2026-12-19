// =====================================================================
//  CONFIGURAÇÃO DO SISTEMA — este é o ÚNICO arquivo que você precisa editar.
//  Os dados ficam no painel do Supabase: Project Settings > API
// =====================================================================
window.CONFIG = {
  // URL do projeto Supabase (ex.: https://abcdefgh.supabase.co)
  SUPABASE_URL: "https://dhsdihjpzvyxvrpadxmt.supabase.co",

  // Chave PÚBLICA (anon / publishable). NUNCA coloque aqui a "service_role" nem o Access Token do Mercado Pago.
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRoc2RpaGpwenZ5eHZycGFkeG10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM3MzM5NzcsImV4cCI6MjEwOTMwOTk3N30.LxERvOvCQrGpoG-mm9a7bUxIp2wZ7be0B92Ijo8-Dys",

  // Nome exibido no sistema
  NOME_APP: "Gestão de Obras",

  // Minutos sem uso até encerrar a sessão automaticamente
  MINUTOS_INATIVIDADE: 30,

  // Verificação anti-robô (Cloudflare Turnstile) no login, cadastro e "esqueci a senha".
  // Deixe vazio para desligar. Para ligar: cole aqui a "Site Key" PÚBLICA do Turnstile
  // e ative o mesmo serviço em Supabase > Authentication > Attack Protection (com a Secret Key).
  TURNSTILE_SITE_KEY: "",
};
