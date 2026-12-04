import Rect from '../../android/graphics/Rect';
import CharSequence from '../../java/lang/CharSequence';
import Spannable from '../../android/text/Spannable';
import Params from '../../android/text/PrecomputedText/Params';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class PrecomputedText implements Spannable {
    public static class: Class<PrecomputedText>;
    static Params: typeof Params;
    public setSpan(param0: Object, param1: number, param2: number, param3: number): void;
    public toString(): string;
    public getParagraphStart(param0: number): number;
    public getSpanEnd(param0: Object): number;
    public subSequence(param0: number, param1: number): CharSequence;
    public getParagraphEnd(param0: number): number;
    public getParagraphCount(): number;
    public getBounds(param0: number, param1: number, param2: Rect): void;
    public getSpans<T>(param0: number, param1: number, param2: Class<any>): Object[];
    public charAt(param0: number): string;
    public getSpanStart(param0: Object): number;
    public removeSpan(param0: Object): void;
    public getParams(): Params;
    public getWidth(param0: number, param1: number): number;
    public nextSpanTransition(param0: number, param1: number, param2: Class<any>): number;
    public getSpanFlags(param0: Object): number;
    public length(): number;
    public static create(param0: CharSequence, param1: Params): PrecomputedText;
}
