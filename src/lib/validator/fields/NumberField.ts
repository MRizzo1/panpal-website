import { number, preprocess, ZodNumber } from 'zod'

import { Field } from './Field'

export class NumericField extends Field<ZodNumber> {
    constructor(fieldName: string) {
        super(fieldName, number())
    }

    public isNonNegative() {
        this.condition = this.condition.nonnegative(
            `${this.fieldName} can not be negative`
        )
        return this
    }

    public isPositive() {
        this.condition = this.condition.positive(
            `${this.fieldName} can not be zero nor negative`
        )
        return this
    }

    public isInt(): Omit<NumericField, 'maxPrecision'> {
        this.condition = this.condition.int(
            `${this.fieldName} can only be an integer`
        )
        return this
    }

    public gt(value: number) {
        this.condition = this.condition.gt(
            value,
            `${this.fieldName} should be greater than ${value}`
        )
        return this
    }

    public gte(value: number) {
        this.condition = this.condition.gte(
            value,
            `${this.fieldName} should be greater or equal than ${value}`
        )
        return this
    }

    public lt(value: number) {
        this.condition = this.condition.lt(
            value,
            `${this.fieldName} should be less than ${value}`
        )
        return this
    }

    public lte(value: number) {
        this.condition = this.condition.lte(
            value,
            `${this.fieldName} should be less or equal than ${value}`
        )
        return this
    }

    public maxPrecision(value: number) {
        return this.condition.refine(
            (n) => {
                const parts = n.toString().split('.')
                return !parts[1] || parts[1].length <= value
            },
            { message: `Max precision is ${value} decimal places` }
        )
    }

    public isOptional() {
        return this.condition.optional()
    }

    public preprocess() {
        return preprocess((input) => {
            return !!input && !isNaN(input as number) ? Number(input) : 0.0
        }, this.condition)
    }
}
