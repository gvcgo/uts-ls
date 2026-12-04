import Class from '../../../java/lang/Class';
import Preferences from '../../../java/util/prefs/Preferences';
import EventObject from '../../../java/util/EventObject';
export default class PreferenceChangeEvent extends EventObject {
    public static class: Class<PreferenceChangeEvent>;
    public constructor(param0: Preferences, param1: string, param2: string);
    public getKey(): string;
    public getNewValue(): string;
    public getNode(): Preferences;
}
