import NoCopySpan from '../../android/text/NoCopySpan';
import Spannable from '../../android/text/Spannable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface SpanWatcher extends NoCopySpan {
    onSpanChanged(param0: Spannable, param1: Object, param2: number, param3: number, param4: number, param5: number): void;
    onSpanAdded(param0: Spannable, param1: Object, param2: number, param3: number): void;
    onSpanRemoved(param0: Spannable, param1: Object, param2: number, param3: number): void;
}
