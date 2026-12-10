
import Ajv from 'ajv';

const ajv = new Ajv({
  allErrors: true,
  strict: true
});

export function validateSchema(
  schema: object,
  responseData: unknown
): boolean {
  const validate = ajv.compile(schema);
  const isValid = validate(responseData);

  if (!isValid) {
    console.error('Schema validation failed:', validate.errors);
  }

  return isValid;
}
