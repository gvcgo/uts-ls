import Rect from '../../../android/graphics/Rect';
import CharSequence from '../../../java/lang/CharSequence';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface TransformationMethod {
    getTransformation(param0: CharSequence, param1: View): CharSequence;
    onFocusChanged(param0: View, param1: CharSequence, param2: boolean, param3: number, param4: Rect): void;
}
