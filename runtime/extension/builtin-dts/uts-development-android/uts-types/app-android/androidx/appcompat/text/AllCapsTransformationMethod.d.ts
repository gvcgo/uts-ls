import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import CharSequence from '../../../java/lang/CharSequence';
import Locale from '../../../java/util/Locale';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import TransformationMethod from '../../../android/text/method/TransformationMethod';
export default class AllCapsTransformationMethod implements TransformationMethod {
    public static class: Class<AllCapsTransformationMethod>;
    public constructor(param0: Context);
    public getTransformation(param0: CharSequence, param1: View): CharSequence;
    public onFocusChanged(param0: View, param1: CharSequence, param2: boolean, param3: number, param4: Rect): void;
}
