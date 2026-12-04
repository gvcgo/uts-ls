import Format from '../../../java/text/Format';
import FieldPosition from '../../../java/text/FieldPosition';
import StringBuffer from '../../../java/lang/StringBuffer';
import ParsePosition from '../../../java/text/ParsePosition';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SelectFormat extends Format {
    public static class: Class<SelectFormat>;
    public constructor(param0: string);
    public toString(): string;
    public format(param0: string): string;
    public equals(param0: Object): boolean;
    public parseObject(param0: string): Object;
    public parseObject(param0: string, param1: ParsePosition): Object;
    public toPattern(): string;
    public format(param0: Object, param1: StringBuffer, param2: FieldPosition): StringBuffer;
    public applyPattern(param0: string): void;
    public hashCode(): number;
}
