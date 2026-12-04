import KeyEvent from '../../../android/view/KeyEvent';
import Class from '../../../java/lang/Class';
export default interface Callback {
    onKeyUp(param0: number, param1: KeyEvent): boolean;
    onKeyLongPress(param0: number, param1: KeyEvent): boolean;
    onKeyDown(param0: number, param1: KeyEvent): boolean;
    onKeyMultiple(param0: number, param1: number, param2: KeyEvent): boolean;
}
