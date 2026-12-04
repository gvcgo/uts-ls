import Context from '../../android/content/Context';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import TwoStatePreference from '../../android/preference/TwoStatePreference';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class SwitchPreference extends TwoStatePreference {
    public static class: Class<SwitchPreference>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public constructor(param0: Context, param1: AttributeSet);
    public setSwitchTextOff(param0: number): void;
    public setSwitchTextOn(param0: number): void;
    public getSwitchTextOn(): CharSequence;
    public setSwitchTextOn(param0: CharSequence): void;
    protected onBindView(param0: View): void;
    public setSwitchTextOff(param0: CharSequence): void;
    public getSwitchTextOff(): CharSequence;
}
