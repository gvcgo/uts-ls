import Class from '../../../java/lang/Class';
import Preferences from '../../../java/util/prefs/Preferences';
export default interface PreferencesFactory {
    systemRoot(): Preferences;
    userRoot(): Preferences;
}
