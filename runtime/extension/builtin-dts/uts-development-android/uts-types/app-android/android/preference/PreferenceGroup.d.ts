import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import Preference from '../../android/preference/Preference';
import Class from '../../java/lang/Class';
export default class PreferenceGroup extends Preference {
    public static class: Class<PreferenceGroup>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onAttachedToActivity(): void;
    public isOrderingAsAdded(): boolean;
    protected onPrepareAddPreference(param0: Preference): boolean;
    protected dispatchRestoreInstanceState(param0: Bundle): void;
    public addPreference(param0: Preference): boolean;
    public setOrderingAsAdded(param0: boolean): void;
    public notifyDependencyChange(param0: boolean): void;
    public getPreferenceCount(): number;
    protected onPrepareForRemoval(): void;
    public removeAll(): void;
    public findPreference(param0: CharSequence): Preference;
    public addItemFromInflater(param0: Preference): void;
    public getPreference(param0: number): Preference;
    public removePreference(param0: Preference): boolean;
    protected isOnSameScreenAsChildren(): boolean;
    protected dispatchSaveInstanceState(param0: Bundle): void;
}
