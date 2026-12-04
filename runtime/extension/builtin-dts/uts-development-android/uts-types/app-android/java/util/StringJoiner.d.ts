import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
export default class StringJoiner {
    public static class: Class<StringJoiner>;
    public constructor(param0: CharSequence, param1: CharSequence, param2: CharSequence);
    public constructor(param0: CharSequence);
    public toString(): string;
    public merge(param0: StringJoiner): StringJoiner;
    public add(param0: CharSequence): StringJoiner;
    public setEmptyValue(param0: CharSequence): StringJoiner;
    public length(): number;
}
