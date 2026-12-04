import KeyEvent from '../../../android/view/KeyEvent';
import Spannable from '../../../android/text/Spannable';
import Editable from '../../../android/text/Editable';
import SpanWatcher from '../../../android/text/SpanWatcher';
import View from '../../../android/view/View';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import { Capitalize } from '../../../android/text/method/TextKeyListener/Capitalize';
import BaseKeyListener from '../../../android/text/method/BaseKeyListener';
export default class MultiTapKeyListener extends BaseKeyListener implements SpanWatcher {
    public static class: Class<MultiTapKeyListener>;
    public constructor(param0: Capitalize, param1: boolean);
    public getInputType(): number;
    public onSpanChanged(param0: Spannable, param1: Object, param2: number, param3: number, param4: number, param5: number): void;
    public onSpanAdded(param0: Spannable, param1: Object, param2: number, param3: number): void;
    public onKeyDown(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    public onSpanRemoved(param0: Spannable, param1: Object, param2: number, param3: number): void;
    public static getInstance(param0: boolean, param1: Capitalize): MultiTapKeyListener;
}
