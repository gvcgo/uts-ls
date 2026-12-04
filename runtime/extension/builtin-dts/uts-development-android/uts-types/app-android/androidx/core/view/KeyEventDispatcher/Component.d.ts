import KeyEvent from '../../../../android/view/KeyEvent';
import Class from '../../../../java/lang/Class';
export default interface Component {
    superDispatchKeyEvent(param0: KeyEvent): boolean;
}
