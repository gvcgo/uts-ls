import TextView from '../../../android/widget/TextView';
import KeyEvent from '../../../android/view/KeyEvent';
import MotionEvent from '../../../android/view/MotionEvent';
import Spannable from '../../../android/text/Spannable';
import Class from '../../../java/lang/Class';
import ScrollingMovementMethod from '../../../android/text/method/ScrollingMovementMethod';
import MovementMethod from '../../../android/text/method/MovementMethod';
export default class LinkMovementMethod extends ScrollingMovementMethod {
    public static class: Class<LinkMovementMethod>;
    public constructor();
    protected handleMovementKey(param0: TextView, param1: Spannable, param2: number, param3: number, param4: KeyEvent): boolean;
    public onTouchEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
    public onTakeFocus(param0: TextView, param1: Spannable, param2: number): void;
    protected right(param0: TextView, param1: Spannable): boolean;
    public initialize(param0: TextView, param1: Spannable): void;
    protected down(param0: TextView, param1: Spannable): boolean;
    protected left(param0: TextView, param1: Spannable): boolean;
    public canSelectArbitrarily(): boolean;
    protected up(param0: TextView, param1: Spannable): boolean;
    public static getInstance(): MovementMethod;
}
