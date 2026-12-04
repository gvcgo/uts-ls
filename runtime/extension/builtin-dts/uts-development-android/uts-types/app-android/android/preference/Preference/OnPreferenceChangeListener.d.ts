import Preference from '../../../android/preference/Preference';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface OnPreferenceChangeListener {
    onPreferenceChange(param0: Preference, param1: Object): boolean;
}
