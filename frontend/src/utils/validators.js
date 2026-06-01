export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
export const plateRegex = /^R[A-Z]{2}\d{3}[A-Z]$/;
export const phoneRegex = /^(078|079|072)\d{7}$/;

export function validateRequired(values, rules) {
  return rules.reduce((errors, rule) => {
    const value = values[rule.name]?.toString().trim();
    if (rule.required && !value) errors[rule.name] = `${rule.label} is required.`;
    if (value && rule.type === "email" && !emailRegex.test(value)) errors[rule.name] = "Enter a valid email address.";
    if (value && rule.type === "password" && !passwordRegex.test(value)) errors[rule.name] = "Use 8+ chars, one uppercase letter, and one number.";
    if (value && rule.type === "plate" && !plateRegex.test(value)) errors[rule.name] = "Use Rwandan plate format RAA123A.";
    if (value && rule.type === "phone" && !phoneRegex.test(value)) errors[rule.name] = "Use a valid Rwandan phone number.";
    return errors;
  }, {});
}
