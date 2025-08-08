import { ObjectSchema } from 'joi';

const validator = (scheme: ObjectSchema, body: any): string | undefined => {
  const { error } = scheme.validate(body, {
    errors: { wrap: { label: '' } },
  });

  if (error) {
    const { details } = error;
    return details.map((i) => i.message).join(',');
  }

  return undefined;
};

export default validator;
