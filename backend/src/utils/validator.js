const EMAIL_REGEX = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  const role = body?.role ?? "student";

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email, and password are required";
  }
  if (name.trim().length < 2 || name.trim().length > 100) {
    return "Name must be between 2 and 100 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8 || password.length > 72) {
    return "Password must be between 8 and 72 characters";
  }
  if (role !== "student" && role !== "staff") {
    return "Role must be student or staff";
  }

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }

  return null;
}
