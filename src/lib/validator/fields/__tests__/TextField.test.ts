import { describe, expect, it } from 'vitest'

import { TextField } from '../TextField'

describe('TextField', () => {
    describe('isRequired', () => {
        const schema = new TextField('Name').isRequired().toCondition()

        it('accepts a non-empty string', () => {
            expect(schema.safeParse('Ana').success).toBe(true)
        })

        it('rejects an empty string with a field-specific message', () => {
            const result = schema.safeParse('')

            expect(result.success).toBe(false)
            expect(result.error?.issues[0].message).toBe('Name is required')
        })
    })

    describe('minLength', () => {
        const schema = new TextField('Password').minLength(8).toCondition()

        it('accepts a string at the minimum length', () => {
            expect(schema.safeParse('12345678').success).toBe(true)
        })

        it('rejects a string shorter than the minimum', () => {
            const result = schema.safeParse('1234567')

            expect(result.success).toBe(false)
            expect(result.error?.issues[0].message).toBe(
                'Password at least 8 characters'
            )
        })
    })

    describe('maxLength', () => {
        const schema = new TextField('Title').maxLength(5).toCondition()

        it('accepts a string at the maximum length', () => {
            expect(schema.safeParse('abcde').success).toBe(true)
        })

        it('rejects a string longer than the maximum', () => {
            const result = schema.safeParse('abcdef')

            expect(result.success).toBe(false)
            expect(result.error?.issues[0].message).toBe(
                'Title must be less than 5 characters'
            )
        })
    })

    describe('isOptional', () => {
        it('accepts undefined', () => {
            const schema = new TextField('Bio').isOptional()

            expect(schema.safeParse(undefined).success).toBe(true)
        })
    })

    describe('isOptionalAndCanBeEmpty', () => {
        const schema = new TextField('Bio')
            .minLength(3)
            .isOptionalAndCanBeEmpty()

        it('accepts an empty string even with a minimum length', () => {
            expect(schema.safeParse('').success).toBe(true)
        })

        it('still validates non-empty values', () => {
            expect(schema.safeParse('ab').success).toBe(false)
        })
    })

    describe('preprocess', () => {
        it('trims whitespace before validating', () => {
            const schema = new TextField('Name').isRequired().preprocess()

            expect(schema.safeParse('  Ana  ')).toEqual({
                success: true,
                data: 'Ana',
            })
        })

        it('treats whitespace-only input as empty', () => {
            const schema = new TextField('Name').isRequired().preprocess()

            expect(schema.safeParse('   ').success).toBe(false)
        })

        it('turns non-string input into an empty string', () => {
            const schema = new TextField('Name').isRequired().preprocess()

            expect(schema.safeParse(42).success).toBe(false)
        })
    })
})
