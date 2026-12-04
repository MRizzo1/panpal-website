import { describe, expect, it } from 'vitest'

import {
    BooleanField,
    DropdownField,
    EmailField,
    NumericField,
    TextField,
    URLField,
} from '../fields'
import validate from '../validate'

describe('validate', () => {
    it.each([
        ['boolean', BooleanField],
        ['numeric', NumericField],
        ['text', TextField],
        ['email', EmailField],
        ['url', URLField],
        ['dropdown', DropdownField],
    ] as const)('%s() returns a %O', (method, FieldClass) => {
        expect(validate[method]('Field')).toBeInstanceOf(FieldClass)
    })

    it('booleanCondition() returns a ready-to-use boolean schema', () => {
        const schema = validate.booleanCondition('Accepted')

        expect(schema.safeParse(true).success).toBe(true)
        expect(schema.safeParse('true').success).toBe(false)
    })

    it('uses the field name in validation messages', () => {
        const schema = validate.text('Display name').isRequired().toCondition()

        expect(schema.safeParse('').error?.issues[0].message).toBe(
            'Display name is required'
        )
    })
})
