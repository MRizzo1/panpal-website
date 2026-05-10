export class Field<T> {
    protected readonly fieldName: string
    protected condition: T

    constructor(fieldName: string, condition: T) {
        this.fieldName = fieldName
        this.condition = condition
    }

    public toCondition() {
        return this.condition
    }
}
