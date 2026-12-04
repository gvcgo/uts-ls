import TextView from '../../../android/widget/TextView';
import KeyEvent from '../../../android/view/KeyEvent';
import MotionEvent from '../../../android/view/MotionEvent';
import Spannable from '../../../android/text/Spannable';
import Class from '../../../java/lang/Class';
import BaseMovementMethod from '../../../android/text/method/BaseMovementMethod';
import MovementMethod from '../../../android/text/method/MovementMethod';
export default class ArrowKeyMovementMethod extends BaseMovementMethod implements MovementMethod {
    public static class: Class<ArrowKeyMovementMethod>;
    public constructor();
    protected pageUp(param0: TextView, param1: Spannable): boolean;
    protected handleMovementKey(param0: TextView, param1: Spannable, param2: number, param3: number, param4: KeyEvent): boolean;
    protected home(param0: TextView, param1: Spannable): boolean;
    protected top(param0: TextView, param1: Spannable): boolean;
    protected lineStart(param0: TextView, param1: Spannable): boolean;
    public initialize(param0: TextView, param1: Spannable): void;
    protected bottom(param0: TextView, param1: Spannable): boolean;
    public canSelectArbitrarily(): boolean;
    protected up(param0: TextView, param1: Spannable): boolean;
    public onTouchEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
    public onTakeFocus(param0: TextView, param1: Spannable, param2: number): void;
    protected right(param0: TextView, param1: Spannable): boolean;
    protected end(param0: TextView, param1: Spannable): boolean;
    protected down(param0: TextView, param1: Spannable): boolean;
    protected lineEnd(param0: TextView, param1: Spannable): boolean;
    protected left(param0: TextView, param1: Spannable): boolean;
    protected pageDown(param0: TextView, param1: Spannable): boolean;
    public static getInstance(): MovementMethod;
}
