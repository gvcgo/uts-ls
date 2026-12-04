import Context from '../../android/content/Context';
import PreferenceGroup from '../../android/preference/PreferenceGroup';
import AttributeSet from '../../android/util/AttributeSet';
import Preference from '../../android/preference/Preference';
import Class from '../../java/lang/Class';
export default class PreferenceCategory extends PreferenceGroup {
    public static class: Class<PreferenceCategory>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public constructor(param0: Context, param1: AttributeSet);
    public shouldDisableDependents(): boolean;
    protected onPrepareAddPreference(param0: Preference): boolean;
    public isEnabled(): boolean;
}
