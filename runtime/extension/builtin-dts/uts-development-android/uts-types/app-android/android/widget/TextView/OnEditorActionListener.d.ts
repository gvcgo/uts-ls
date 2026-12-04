import TextView from '../../../android/widget/TextView';
import KeyEvent from '../../../android/view/KeyEvent';
import Class from '../../../java/lang/Class';
export default interface OnEditorActionListener {
    onEditorAction(param0: TextView, param1: number, param2: KeyEvent): boolean;
}
