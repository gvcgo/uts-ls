import ViewStub from '../../../android/view/ViewStub';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnInflateListener {
    onInflate(param0: ViewStub, param1: View): void;
}
