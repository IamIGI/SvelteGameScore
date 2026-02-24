import * as yup from 'yup';

export interface ArticleData {
  firstname: string;
  lastname: string;
}

export interface FromValidationResult {
  success: boolean;
  data?: ArticleData;
  errors?: Record<string, string>;
}

export type PartialArticleData = Partial<ArticleData>;

export default async function schemaValidation(
  formData: FormData,
): Promise<FromValidationResult> {
  /// GET THE FORM DATA
  const getString = (f: FormData, key: string) =>
    String(f.get(key) ?? '');

  const data: ArticleData = {
    firstname: getString(formData, 'firstname'),
    lastname: getString(formData, 'lastname'),
  };

  /// CREATE SCHEMA
  const schema = yup.object({
    firstname: yup
      .string()
      .required('firstname is required')
      .min(5)
      .max(100),
    lastname: yup
      .string()
      .required('lastname is required')
      .min(5)
      .max(200),
  });

  // VALIDATION
  try {
    await schema.validate(data, { abortEarly: false });
    return { success: true, data: data };
  } catch (errors: any) {
    let newErrors: Record<string, string> = {};
    errors.inner.forEach(
      ({
        path,
        message,
      }: {
        path: string;
        message: string;
      }) => {
        if (path != null) {
          //@ts-ignore
          newErrors[path] = message;
        }
      },
    );

    return { success: false, errors: newErrors };
  }
}
