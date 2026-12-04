import KeyEvent from '../../../android/view/KeyEvent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Editable from '../../../android/text/Editable';
export default interface KeyListener {
    clearMetaKeyState(param0: View, param1: Editable, param2: number): void;
    getInputType(): number;
    onKeyOther(param0: View, param1: Editable, param2: KeyEvent): boolean;
    onKeyUp(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    onKeyDown(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
}
