import { describe, expect, it } from 'vitest'

import { EmailField } from '../EmailField'

describe('EmailField', () => {
    const schema = new EmailField('Email').toCondition()

    it('accepts a valid email', () => {
        expect(schema.safeParse('cook@panpal.app').success).toBe(true)
    })

    it.each(['cook', 'cook@', '@panpal.app', 'cook@panpal'])(
        'rejects %s with a field-specific message',
        (value) => {
            const result = schema.safeParse(value)

            expect(result.success).toBe(false)
            expect(result.error?.issues[0].message).toBe(
                'Email must be a valid email'
            )
        }
    )

    it('keeps TextField rules available', () => {
        const required = new EmailField('Email').isRequired().toCondition()

        expect(required.safeParse('').success).toBe(false)
    })
})
