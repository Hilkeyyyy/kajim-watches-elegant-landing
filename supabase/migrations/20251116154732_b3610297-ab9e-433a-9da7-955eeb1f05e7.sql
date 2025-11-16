-- ============================================
-- REFATORAÇÃO CRÍTICA DE SEGURANÇA - PARTE 2
-- ============================================
-- Políticas RLS e funções de gerenciamento

-- 1. Políticas RLS para user_roles
CREATE POLICY "Super admins podem ver todas as roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (public.is_super_admin(auth.uid()));

CREATE POLICY "Super admins podem inserir roles"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (public.is_super_admin(auth.uid()));

CREATE POLICY "Super admins podem atualizar roles"
ON public.user_roles
FOR UPDATE
TO authenticated
USING (public.is_super_admin(auth.uid()))
WITH CHECK (public.is_super_admin(auth.uid()));

CREATE POLICY "Super admins podem deletar roles"
ON public.user_roles
FOR DELETE
TO authenticated
USING (public.is_super_admin(auth.uid()));

-- 2. Função para adicionar role
CREATE OR REPLACE FUNCTION public.add_user_role(_user_id uuid, _role app_role)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
BEGIN
  IF NOT public.is_super_admin(auth.uid()) THEN
    RAISE EXCEPTION 'Apenas super administradores podem adicionar roles';
  END IF;

  INSERT INTO public.user_roles (user_id, role, created_by)
  VALUES (_user_id, _role, auth.uid())
  ON CONFLICT (user_id, role) DO NOTHING;

  PERFORM public.log_admin_action(
    'role_added',
    'user_roles',
    _user_id,
    jsonb_build_object('role', _role::text, 'added_by', auth.uid())
  );
END;
$$;

-- 3. Função para remover role
CREATE OR REPLACE FUNCTION public.remove_user_role(_user_id uuid, _role app_role)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
BEGIN
  IF NOT public.is_super_admin(auth.uid()) THEN
    RAISE EXCEPTION 'Apenas super administradores podem remover roles';
  END IF;

  DELETE FROM public.user_roles
  WHERE user_id = _user_id AND role = _role;

  PERFORM public.log_admin_action(
    'role_removed',
    'user_roles',
    _user_id,
    jsonb_build_object('role', _role::text, 'removed_by', auth.uid())
  );
END;
$$;

-- 4. Atualizar função update_user_role_secure
CREATE OR REPLACE FUNCTION public.update_user_role_secure(target_user_id uuid, new_role text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
DECLARE
  v_old_roles text[];
BEGIN
  IF NOT public.is_super_admin(auth.uid()) THEN
    PERFORM log_security_event(
      'unauthorized_role_change_attempt',
      jsonb_build_object(
        'target_user_id', target_user_id,
        'attempted_role', new_role,
        'caller_id', auth.uid()
      ),
      'high'
    );
    RAISE EXCEPTION 'Unauthorized: Only super administrators can update user roles';
  END IF;

  IF new_role NOT IN ('user', 'admin') THEN
    RAISE EXCEPTION 'Invalid role: %', new_role;
  END IF;

  -- Capturar roles antigas
  SELECT array_agg(role::text) INTO v_old_roles
  FROM public.user_roles
  WHERE user_id = target_user_id;

  -- Remover todas as roles
  DELETE FROM public.user_roles WHERE user_id = target_user_id;

  -- Adicionar nova role
  INSERT INTO public.user_roles (user_id, role, created_by)
  VALUES (target_user_id, new_role::app_role, auth.uid());

  PERFORM log_security_event(
    'role_updated',
    jsonb_build_object(
      'target_user_id', target_user_id,
      'old_roles', v_old_roles,
      'new_role', new_role,
      'caller_id', auth.uid()
    ),
    'high'
  );

  RETURN true;
END;
$$;

-- 5. Atualizar handle_new_user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email)
  );

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user'::app_role);

  RETURN NEW;
END;
$$;

-- 6. Comentários
COMMENT ON FUNCTION public.add_user_role IS 'Adiciona role a usuário - apenas super admins';
COMMENT ON FUNCTION public.remove_user_role IS 'Remove role de usuário - apenas super admins';