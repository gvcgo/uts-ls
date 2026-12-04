import Preference from '../../../android/preference/Preference';
import Class from '../../../java/lang/Class';
export default interface OnPreferenceClickListener {
    onPreferenceClick(param0: Preference): boolean;
}
