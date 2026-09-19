import { TextField } from './TextField'

export class EmailField extends TextField {
    constructor(fieldName: string) {
        super(fieldName)
        this.condition = this.condition.email(
            `${fieldName} must be a valid email`
        )
    }
}
