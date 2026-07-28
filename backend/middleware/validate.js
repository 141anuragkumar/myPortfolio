import { validationResult } from 'express-validator';

// Runs after an express-validator chain; short-circuits with a 400 if any rule failed.
export default function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
}
