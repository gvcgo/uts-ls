import Spanned from '../../android/text/Spanned';
import CharSequence from '../../java/lang/CharSequence';
import GetChars from '../../android/text/GetChars';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SpannedString implements CharSequence, GetChars, Spanned {
    public static class: Class<SpannedString>;
    public constructor(param0: CharSequence);
    public getChars(param0: number, param1: number, param2: string[], param3: number): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getSpanEnd(param0: Object): number;
    public subSequence(param0: number, param1: number): CharSequence;
    public getSpans<T>(param0: number, param1: number, param2: Class<any>): Object[];
    public charAt(param0: number): string;
    public getSpanStart(param0: Object): number;
    public nextSpanTransition(param0: number, param1: number, param2: Class<any>): number;
    public length(): number;
    public getSpanFlags(param0: Object): number;
    public hashCode(): number;
    public static valueOf(param0: CharSequence): SpannedString;
}
