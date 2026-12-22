/** The errors of a form, field by field, written for the user. */
export type FieldErrors<Input> = Partial<Record<keyof Input, string>>;

/** The result of checking a form: its errors and its normalized values. */
export interface FormCheck<Input, Values> {
    errors: FieldErrors<Input>;
    values: Values;
}
