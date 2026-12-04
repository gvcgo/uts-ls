import Field from '../../../java/text/Format/Field';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ConstrainedFieldPosition {
    public static class: Class<ConstrainedFieldPosition>;
    public constructor();
    public matchesField(param0: Field, param1: Object): boolean;
    public toString(): string;
    public constrainClass(param0: Class<any>): void;
    public constrainField(param0: Field): void;
    public setState(param0: Field, param1: Object, param2: number, param3: number): void;
    public getField(): Field;
    public setInt64IterationContext(param0: number): void;
    public getLimit(): number;
    public getFieldValue(): Object;
    public getStart(): number;
    public getInt64IterationContext(): number;
    public reset(): void;
}
