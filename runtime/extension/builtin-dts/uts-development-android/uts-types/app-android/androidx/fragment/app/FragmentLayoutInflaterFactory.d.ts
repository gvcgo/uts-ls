import Context from '../../../android/content/Context';
import FragmentManager from '../../../androidx/fragment/app/FragmentManager';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Factory2 from '../../../android/view/LayoutInflater/Factory2';
export default class FragmentLayoutInflaterFactory implements Factory2 {
    public static class: Class<FragmentLayoutInflaterFactory>;
    public mFragmentManager: FragmentManager;
    public constructor(param0: FragmentManager);
    public onCreateView(param0: View, param1: string, param2: Context, param3: AttributeSet): View;
    public onCreateView(param0: string, param1: Context, param2: AttributeSet): View;
}
