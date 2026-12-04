import List from '../../../../java/util/List';
import ComponentName from '../../../../android/content/ComponentName';
import Class from '../../../../java/lang/Class';
export default class ShortcutQuery {
    public static class: Class<ShortcutQuery>;
    public static FLAG_MATCH_PINNED_BY_ANY_LAUNCHER: number;
    public static FLAG_MATCH_MANIFEST: number;
    public static FLAG_GET_KEY_FIELDS_ONLY: number;
    public static FLAG_MATCH_DYNAMIC: number;
    public static FLAG_MATCH_CACHED: number;
    public static FLAG_MATCH_PINNED: number;
    public constructor();
    public setChangedSince(param0: number): ShortcutQuery;
    public setShortcutIds(param0: List<any>): ShortcutQuery;
    public setActivity(param0: ComponentName): ShortcutQuery;
    public setPackage(param0: string): ShortcutQuery;
    public setQueryFlags(param0: number): ShortcutQuery;
    public setLocusIds(param0: List<any>): ShortcutQuery;
}
