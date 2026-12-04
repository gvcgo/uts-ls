import Field from '../../java/text/Format/Field';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class FieldPosition {
    public static class: Class<FieldPosition>;
    public constructor(param0: number);
    public constructor(param0: Field, param1: number);
    public constructor(param0: Field);
    public toString(): string;
    public getEndIndex(): number;
    public equals(param0: Object): boolean;
    public getFieldAttribute(): Field;
    public setBeginIndex(param0: number): void;
    public getBeginIndex(): number;
    public getField(): number;
    public setEndIndex(param0: number): void;
    public hashCode(): number;
}
