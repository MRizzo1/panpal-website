import { z } from 'zod'

import { TextField } from './textfield'

export class URLField extends TextField {
    constructor(fieldName: string) {
        super(fieldName)
        this.condition = this.condition.url(`${fieldName} must be a valid URL`)
    }

    public withRegex(regex: RegExp) {
        this.condition = this.condition.regex(
            regex,
            `${this.fieldName} must be a valid URL`
        )
        return this
    }

    public isOptionalAndCanBeEmpty() {
        return this.condition.optional().or(z.literal(''))
    }
}
