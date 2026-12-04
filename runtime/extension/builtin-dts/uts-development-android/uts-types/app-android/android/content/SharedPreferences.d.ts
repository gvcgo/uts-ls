import Map from '../../java/util/Map';
import OnSharedPreferenceChangeListener from '../../android/content/SharedPreferences/OnSharedPreferenceChangeListener';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import Editor from '../../android/content/SharedPreferences/Editor';
export default interface SharedPreferences {
    static OnSharedPreferenceChangeListener: typeof OnSharedPreferenceChangeListener;
    static Editor: typeof Editor;
    getStringSet(param0: string, param1: Set<any>): Set<any>;
    edit(): Editor;
    getInt(param0: string, param1: number): number;
    getLong(param0: string, param1: number): number;
    getBoolean(param0: string, param1: boolean): boolean;
    getString(param0: string, param1: string): string;
    unregisterOnSharedPreferenceChangeListener(param0: OnSharedPreferenceChangeListener): void;
    getAll(): Map<any, any>;
    getFloat(param0: string, param1: number): number;
    registerOnSharedPreferenceChangeListener(param0: OnSharedPreferenceChangeListener): void;
    contains(param0: string): boolean;
}
