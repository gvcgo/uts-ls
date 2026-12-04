import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface LayoutInflaterFactory {
    onCreateView(param0: View, param1: string, param2: Context, param3: AttributeSet): View;
}
