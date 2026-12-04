import ContentResolver from '../../../android/content/ContentResolver';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import SettingsColumns from '../../../android/provider/Contacts/SettingsColumns';
export default class Settings implements BaseColumns, SettingsColumns {
    public static class: Class<Settings>;
    public static DEFAULT_SORT_ORDER: string;
    public static SYNC_EVERYTHING: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_DIRECTORY: string;
    public static setSetting(param0: ContentResolver, param1: string, param2: string, param3: string): void;
    public static getSetting(param0: ContentResolver, param1: string, param2: string): string;
}
