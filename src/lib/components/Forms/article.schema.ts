import * as yup from 'yup';

export interface ArticleData {
  game: string;
  title: string;
  description: string;
  // rating comes from the form as a string; server can parse to number
  rating?: string;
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
    game: getString(formData, 'game'),
    title: getString(formData, 'title'),
    description: getString(formData, 'description'),
    rating: getString(formData, 'rating'),
  };

  /// CREATE SCHEMA
  const schema = yup.object({
    game: yup
      .string()
      .required('Game is required')
      .min(5)
      .max(100),
    title: yup
      .string()
      .required('Title is required')
      .min(5)
      .max(200),
    description: yup
      .string()
      .required('Description is required')
      .min(100)
      .max(5000),
    rating: yup
      .string()
      .required('Rating is required')
      .notOneOf(
        ['Select a rating'],
        'You nee to select a rating',
      ),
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
