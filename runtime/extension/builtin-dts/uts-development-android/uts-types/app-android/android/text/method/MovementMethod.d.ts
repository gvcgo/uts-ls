import TextView from '../../../android/widget/TextView';
import KeyEvent from '../../../android/view/KeyEvent';
import MotionEvent from '../../../android/view/MotionEvent';
import Spannable from '../../../android/text/Spannable';
import Class from '../../../java/lang/Class';
export default interface MovementMethod {
    onTakeFocus(param0: TextView, param1: Spannable, param2: number): void;
    onTouchEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
    onGenericMotionEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
    initialize(param0: TextView, param1: Spannable): void;
    onKeyDown(param0: TextView, param1: Spannable, param2: number, param3: KeyEvent): boolean;
    onKeyOther(param0: TextView, param1: Spannable, param2: KeyEvent): boolean;
    canSelectArbitrarily(): boolean;
    onKeyUp(param0: TextView, param1: Spannable, param2: number, param3: KeyEvent): boolean;
    onTrackballEvent(param0: TextView, param1: Spannable, param2: MotionEvent): boolean;
}
