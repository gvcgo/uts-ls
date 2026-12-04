import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
import GetChars from '../../android/text/GetChars';
export default class AlteredCharSequence implements CharSequence, GetChars {
    public static class: Class<AlteredCharSequence>;
    public charAt(param0: number): string;
    public getChars(param0: number, param1: number, param2: string[], param3: number): void;
    public toString(): string;
    public subSequence(param0: number, param1: number): CharSequence;
    public length(): number;
    public static make(param0: CharSequence, param1: string[], param2: number, param3: number): AlteredCharSequence;
}
