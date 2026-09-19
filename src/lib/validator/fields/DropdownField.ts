import { string, z, ZodString } from 'zod'

import { Field } from './Field'

export class DropdownField extends Field<ZodString> {
    constructor(fieldName: string) {
        super(fieldName, string())
    }

    public isRequired() {
        this.condition = this.condition.min(1, `${this.fieldName} is required`)
        return this
    }

    public isOptional() {
        return this.condition.optional()
    }

    public isOptionalAndCanBeEmpty() {
        return this.condition.optional().or(z.literal(''))
    }

    public oneOf(options: string[]) {
        this.condition = z
            .enum(options as [string, ...string[]])
            .refine((val) => options.includes(val), {
                message: `${this.fieldName} must be one of the available options`,
            }) as unknown as ZodString
        return this
    }
}
