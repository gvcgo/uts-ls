import EventListener from '../../../java/util/EventListener';
import Class from '../../../java/lang/Class';
import PreferenceChangeEvent from '../../../java/util/prefs/PreferenceChangeEvent';
export default interface PreferenceChangeListener extends EventListener {
    preferenceChange(param0: PreferenceChangeEvent): void;
}
