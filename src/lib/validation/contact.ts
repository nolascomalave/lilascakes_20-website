export type ContactValidationInput = {
  name: string;
  email: string;
  message: string;
  consent: boolean;
};

export type ContactValidationCode =
  | "invalid_name"
  | "invalid_email"
  | "invalid_message"
  | "consent_required";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactInput(
  input: ContactValidationInput,
): ContactValidationCode[] {
  const errors: ContactValidationCode[] = [];
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.push("invalid_name");
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    errors.push("invalid_email");
  }

  if (message.length < 10 || message.length > 5000) {
    errors.push("invalid_message");
  }

  if (input.consent !== true) {
    errors.push("consent_required");
  }

  return errors;
}
