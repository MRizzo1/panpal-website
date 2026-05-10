import {
    BooleanField,
    DropdownField,
    EmailField,
    NumericField,
    TextField,
    URLField,
} from './fields'

const validate = {
    boolean: (fieldName: string) => new BooleanField(fieldName),
    booleanCondition: (fieldName: string) =>
        new BooleanField(fieldName).toCondition(),
    numeric: (fieldName: string) => new NumericField(fieldName),
    text: (fieldName: string) => new TextField(fieldName),
    email: (fieldName: string) => new EmailField(fieldName),
    url: (fieldName: string) => new URLField(fieldName),
    dropdown: (fieldName: string) => new DropdownField(fieldName),
}

export default validate
