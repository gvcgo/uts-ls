import KeyEvent from '../../../android/view/KeyEvent';
import Class from '../../../java/lang/Class';
import DialogInterface from '../../../android/content/DialogInterface';
export default interface OnKeyListener {
    onKey(param0: DialogInterface, param1: number, param2: KeyEvent): boolean;
}
