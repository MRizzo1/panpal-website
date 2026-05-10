import { preprocess, string, z, ZodString } from 'zod'

import { Field } from './field'

export class TextField extends Field<ZodString> {
    constructor(fieldName: string) {
        super(fieldName, string())
    }

    public isRequired() {
        this.condition = this.condition.min(1, `${this.fieldName} is required`)
        return this
    }

    public maxLength(max: number) {
        this.condition = this.condition.max(
            max,
            `${this.fieldName} must be less than ${max} characters`
        )
        return this
    }

    public minLength(min: number) {
        this.condition = this.condition.min(
            min,
            `${this.fieldName} at least ${min} characters`
        )
        return this
    }

    public isOptional() {
        return this.condition.optional()
    }

    public isOptionalAndCanBeEmpty() {
        return this.condition.optional().or(z.literal(''))
    }

    public preprocess() {
        return preprocess((input) => {
            return typeof input === 'string' ? input.trim() : ''
        }, this.condition)
    }
}
