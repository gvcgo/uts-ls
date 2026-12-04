import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default interface Editor {
    putString(param0: string, param1: string): Editor;
    putFloat(param0: string, param1: number): Editor;
    apply(): void;
    putInt(param0: string, param1: number): Editor;
    putBoolean(param0: string, param1: boolean): Editor;
    putLong(param0: string, param1: number): Editor;
    putStringSet(param0: string, param1: Set<any>): Editor;
    commit(): boolean;
    remove(param0: string): Editor;
    clear(): Editor;
}
