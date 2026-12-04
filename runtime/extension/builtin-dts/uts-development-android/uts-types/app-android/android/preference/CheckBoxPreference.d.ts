import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import TwoStatePreference from '../../android/preference/TwoStatePreference';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class CheckBoxPreference extends TwoStatePreference {
    public static class: Class<CheckBoxPreference>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected onBindView(param0: View): void;
}
