import { boolean, ZodBoolean } from 'zod'

import { Field } from './Field'

export class BooleanField extends Field<ZodBoolean> {
    constructor(fieldName: string) {
        super(fieldName, boolean())
    }

    public isOptional() {
        return this.condition.optional()
    }
}
