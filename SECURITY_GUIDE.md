# Guia de Segurança - HC WATCHES

## 🚨 VULNERABILIDADES CRÍTICAS DETECTADAS

### ⚠️ AÇÃO IMEDIATA NECESSÁRIA

O sistema detectou **3 vulnerabilidades críticas** que precisam ser corrigidas no Supabase Dashboard:

---

## 🔴 1. OTP Expiry (24h) - **CRÍTICO**

**Problema:** Tempo de expiração do OTP está configurado para 24 horas, permitindo janela muito grande para ataques.

**Solução:**
1. Acesse: [Authentication Settings](https://supabase.com/dashboard/project/nhzrqjlyaqxdjfnxuhht/auth/providers)
2. Navegue até: **Authentication → Settings → Auth**
3. Encontre: **OTP Expiry Time**
4. **Altere de 86400s (24h) para 900s (15 min) ou no máximo 1800s (30 min)**
5. Clique em **Save**

**Impacto:** Reduz significativamente a janela de tempo para interceptação de códigos OTP.

---

## 🔴 2. Proteção contra Senhas Vazadas - **CRÍTICO**

**Problema:** Sistema não está verificando se senhas foram expostas em vazamentos conhecidos.

**Solução:**
1. Acesse: [Password Security](https://supabase.com/dashboard/project/nhzrqjlyaqxdjfnxuhht/auth/providers)
2. Navegue até: **Authentication → Settings → Password Security**
3. **Habilite: "Leaked Password Protection"**
4. Configure verificação contra base de dados de senhas comprometidas
5. Clique em **Save**

**Impacto:** Impede que usuários usem senhas que já foram expostas publicamente em vazamentos.

---

## 🟡 3. PostgreSQL Versão - **REQUER ATUALIZAÇÃO**

**Problema:** Patches de segurança disponíveis para PostgreSQL não foram aplicados.

**Solução:**
1. Acesse: [Infrastructure Settings](https://supabase.com/dashboard/project/nhzrqjlyaqxdjfnxuhht/settings/general)
2. Navegue até: **Settings → General → Infrastructure**
3. Verifique a versão atual do PostgreSQL
4. Se houver atualizações disponíveis, clique em **Upgrade**
5. **Atenção:** Agende a atualização em horário de baixo tráfego

**Impacto:** Fecha vulnerabilidades conhecidas e melhora performance.

---

## 📋 Status de Segurança Atual

### ✅ Implementado e Seguro
- **Autenticação unificada** via Supabase Auth com AuthContext
- **RLS (Row Level Security)** ativo em todas as tabelas críticas
- **Funções de verificação de permissão** (`is_admin`, `is_super_admin`)
- **Sanitização de HTML** contra ataques XSS (DOMPurify)
- **Busca parametrizada** contra injeção SQL
- **Logs de auditoria** para ações administrativas
- **Logs de segurança** para tentativas de acesso não autorizado
- **Validação de arquivos** com tipos MIME permitidos
- **Rate limiting** no código (falta configurar no Supabase)

### ⚠️ Configurações Adicionais Recomendadas

#### Rate Limiting (Supabase Dashboard)
1. Acesse: [Rate Limits](https://supabase.com/dashboard/project/nhzrqjlyaqxdjfnxuhht/auth/rate-limits)
2. Configure limites para:
   - **Email Signup**: 5 tentativas por hora por IP
   - **Email Login**: 10 tentativas por hora por IP
   - **Password Reset**: 3 tentativas por hora por email
   - **OTP Requests**: 5 tentativas por hora por número

#### Configurações de Email
1. Acesse: [URL Configuration](https://supabase.com/dashboard/project/nhzrqjlyaqxdjfnxuhht/auth/url-configuration)
2. Configure:
   - **Site URL**: URL principal do site em produção
   - **Redirect URLs**: Adicione todas as URLs permitidas (produção, staging, localhost)

### 🔒 Políticas RLS Implementadas

#### Tabela `profiles`
- Usuários só veem seus próprios perfis
- Admins podem ver todos os perfis
- Super admins têm acesso total

#### Tabela `products`
- Leitura pública para todos
- Modificação apenas para admins
- Super admins têm acesso total

#### Tabela `cart_items`
- Usuários só veem/modificam seus próprios itens
- Admins podem gerenciar todos os carrinhos

#### Tabela `security_audit_logs`
- Inserção para usuários autenticados
- Visualização apenas para super admins

## 🚨 Verificações de Segurança

### Checklist de Validação:
- [ ] Usuário comum não consegue acessar `/admin/*`
- [ ] Logs são gerados para tentativas de acesso não autorizado
- [ ] RLS está ativo em todas as tabelas
- [ ] Funções de verificação de permissão funcionam corretamente
- [ ] Sanitização de entrada está funcionando
- [ ] Rate limiting está configurado

### Testes de Penetração Básicos:
1. **Teste de Bypass de Admin**: Tentar acessar rotas admin sem permissão
2. **Teste de XSS**: Inserir scripts em campos de entrada
3. **Teste de SQL Injection**: Tentar injetar SQL na busca
4. **Teste de CSRF**: Verificar tokens de autenticação

## 🛡️ Monitoramento

### Logs de Segurança Monitorados:
- `unauthorized_admin_access_attempt` - Tentativas não autorizadas
- `suspicious_search_query` - Buscas suspeitas
- `xss_attempt_blocked` - Tentativas de XSS bloqueadas
- `role_update` - Alterações de permissão
- `admin_action` - Ações administrativas

### Métricas de Segurança:
- Acessar: `/admin/seguranca` para dashboard de segurança
- Logs em tempo real no Supabase Dashboard
- Alertas para atividades suspeitas

## 🔧 Manutenção

### Verificações Periódicas:
1. **Semanal**: Revisar logs de segurança
2. **Mensal**: Atualizar dependências
3. **Trimestral**: Revisar políticas RLS
4. **Anual**: Auditoria completa de segurança

### Atualizações Recomendadas:
- Supabase CLI sempre atualizado
- PostgreSQL versão 15+ (atualmente em 13.3)
- Dependências React/TypeScript atualizadas

## 📞 Contato de Segurança

Para reportar vulnerabilidades:
- Email: security@hcwatches.com.br
- Criar issue no repositório (para problemas não críticos)

---

**Última atualização**: Janeiro 2025
**Próxima revisão**: Abril 2025