import KeyEvent from '../../../../android/view/KeyEvent';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default interface OnUnhandledKeyEventListenerCompat {
    onUnhandledKeyEvent(param0: View, param1: KeyEvent): boolean;
}
