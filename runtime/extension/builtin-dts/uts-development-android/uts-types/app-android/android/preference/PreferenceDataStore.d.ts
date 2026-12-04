import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
export default interface PreferenceDataStore {
    putInt(param0: string, param1: number): void;
    putBoolean(param0: string, param1: boolean): void;
    getStringSet(param0: string, param1: Set<any>): Set<any>;
    putString(param0: string, param1: string): void;
    putStringSet(param0: string, param1: Set<any>): void;
    getFloat(param0: string, param1: number): number;
    putLong(param0: string, param1: number): void;
    putFloat(param0: string, param1: number): void;
    getInt(param0: string, param1: number): number;
    getLong(param0: string, param1: number): number;
    getBoolean(param0: string, param1: boolean): boolean;
    getString(param0: string, param1: string): string;
}
