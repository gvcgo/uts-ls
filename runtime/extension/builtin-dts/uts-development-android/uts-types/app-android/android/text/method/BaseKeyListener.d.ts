import KeyEvent from '../../../android/view/KeyEvent';
import KeyListener from '../../../android/text/method/KeyListener';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import MetaKeyKeyListener from '../../../android/text/method/MetaKeyKeyListener';
import Editable from '../../../android/text/Editable';
export default class BaseKeyListener extends MetaKeyKeyListener implements KeyListener {
    public static class: Class<BaseKeyListener>;
    public constructor();
    public forwardDelete(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    public onKeyOther(param0: View, param1: Editable, param2: KeyEvent): boolean;
    public backspace(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
    public onKeyDown(param0: View, param1: Editable, param2: number, param3: KeyEvent): boolean;
}
