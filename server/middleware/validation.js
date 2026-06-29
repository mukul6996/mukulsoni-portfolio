const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Strips basic HTML tags and trims whitespace from user input.
 */
function sanitize(value) {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim();
}

/**
 * Validates and sanitizes the contact form payload.
 */
export function validateContact(req, res, next) {
  const name = sanitize(req.body?.name);
  const email = sanitize(req.body?.email);
  const message = sanitize(req.body?.message);

  const errors = [];

  if (!name) {
    errors.push("Name is required.");
  }

  if (!email) {
    errors.push("Email is required.");
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push("Please provide a valid email address.");
  }

  if (!message) {
    errors.push("Message is required.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(" "),
      errors,
    });
  }

  req.contact = { name, email, message };
  next();
}
