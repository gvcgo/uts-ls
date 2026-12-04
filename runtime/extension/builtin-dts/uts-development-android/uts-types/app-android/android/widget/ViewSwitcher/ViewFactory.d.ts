import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface ViewFactory {
    makeView(): View;
}
