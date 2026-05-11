function validateLogin(email, password) {
  // .trim() remove espaços acidentais no início/fim
  const cleanEmail = email?.toString().trim();
  const cleanPassword = password?.toString();

  if (!cleanEmail) {
    return { success: false, message: 'E-mail é obrigatório' };
  }
  // ... resto da lógica
}