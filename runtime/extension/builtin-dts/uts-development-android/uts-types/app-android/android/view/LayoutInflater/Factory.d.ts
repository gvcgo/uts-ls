import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface Factory {
    onCreateView(param0: string, param1: Context, param2: AttributeSet): View;
}
