import SharedPreferences from '../../../android/content/SharedPreferences';
import Class from '../../../java/lang/Class';
export default interface OnSharedPreferenceChangeListener {
    onSharedPreferenceChanged(param0: SharedPreferences, param1: string): void;
}
