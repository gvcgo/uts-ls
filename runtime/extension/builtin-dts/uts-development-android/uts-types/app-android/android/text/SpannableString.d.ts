import CharSequence from '../../java/lang/CharSequence';
import Spannable from '../../android/text/Spannable';
import GetChars from '../../android/text/GetChars';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SpannableString implements CharSequence, GetChars, Spannable {
    public static class: Class<SpannableString>;
    public constructor(param0: CharSequence);
    public setSpan(param0: Object, param1: number, param2: number, param3: number): void;
    public getChars(param0: number, param1: number, param2: string[], param3: number): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getSpanEnd(param0: Object): number;
    public subSequence(param0: number, param1: number): CharSequence;
    public getSpans<T>(param0: number, param1: number, param2: Class<any>): Object[];
    public charAt(param0: number): string;
    public getSpanStart(param0: Object): number;
    public removeSpan(param0: Object): void;
    public nextSpanTransition(param0: number, param1: number, param2: Class<any>): number;
    public length(): number;
    public getSpanFlags(param0: Object): number;
    public hashCode(): number;
    public static valueOf(param0: CharSequence): SpannableString;
}
