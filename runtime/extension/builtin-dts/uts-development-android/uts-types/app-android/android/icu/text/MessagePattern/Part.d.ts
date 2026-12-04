import { Type } from '../../../../android/icu/text/MessagePattern/Part/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import { ArgType } from '../../../../android/icu/text/MessagePattern/ArgType';
export default class Part {
    public static class: Class<Part>;
    static Type: typeof Type;
    public getValue(): number;
    public getArgType(): ArgType;
    public toString(): string;
    public getLimit(): number;
    public equals(param0: Object): boolean;
    public getType(): Type;
    public getLength(): number;
    public getIndex(): number;
    public hashCode(): number;
}
