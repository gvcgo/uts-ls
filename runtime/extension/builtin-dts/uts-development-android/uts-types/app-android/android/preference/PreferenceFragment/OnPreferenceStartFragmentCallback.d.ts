import PreferenceFragment from '../../../android/preference/PreferenceFragment';
import Preference from '../../../android/preference/Preference';
import Class from '../../../java/lang/Class';
export default interface OnPreferenceStartFragmentCallback {
    onPreferenceStartFragment(param0: PreferenceFragment, param1: Preference): boolean;
}
