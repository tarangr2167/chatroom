const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

export function isValidEmail(email: string) {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPassword(password: string) {
  return password.length >= 6;
}

export function isValidUserName(userName: string) {
  return USERNAME_REGEX.test(userName.trim());
}
