import CharSequence from '../../java/lang/CharSequence';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Spanned extends CharSequence {
    static SPAN_INCLUSIVE_INCLUSIVE: number;
    static SPAN_MARK_MARK: number;
    static SPAN_POINT_MARK_MASK: number;
    static SPAN_COMPOSING: number;
    static SPAN_INTERMEDIATE: number;
    static SPAN_PRIORITY: number;
    static SPAN_POINT_MARK: number;
    static SPAN_PARAGRAPH: number;
    static SPAN_MARK_POINT: number;
    static SPAN_POINT_POINT: number;
    static SPAN_PRIORITY_SHIFT: number;
    static SPAN_EXCLUSIVE_INCLUSIVE: number;
    static SPAN_EXCLUSIVE_EXCLUSIVE: number;
    static SPAN_INCLUSIVE_EXCLUSIVE: number;
    static SPAN_USER_SHIFT: number;
    static SPAN_USER: number;
    getSpanEnd(param0: Object): number;
    getSpans<T>(param0: number, param1: number, param2: Class<any>): Object[];
    getSpanStart(param0: Object): number;
    nextSpanTransition(param0: number, param1: number, param2: Class<any>): number;
    getSpanFlags(param0: Object): number;
}
