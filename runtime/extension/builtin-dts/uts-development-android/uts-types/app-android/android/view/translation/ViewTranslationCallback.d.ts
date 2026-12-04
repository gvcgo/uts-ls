import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface ViewTranslationCallback {
    onShowTranslation(param0: View): boolean;
    onHideTranslation(param0: View): boolean;
    onClearTranslation(param0: View): boolean;
}
