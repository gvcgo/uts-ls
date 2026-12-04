import Context from '../../../android/content/Context';
import Locale from '../../../java/util/Locale';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Words implements BaseColumns {
    public static class: Class<Words>;
    public static LOCALE: string;
    public static WORD: string;
    public static LOCALE_TYPE_ALL: number;
    public static FREQUENCY: string;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_ITEM_TYPE: string;
    public static APP_ID: string;
    public static CONTENT_TYPE: string;
    public static _ID: string;
    public static CONTENT_URI: Uri;
    public static LOCALE_TYPE_CURRENT: number;
    public static SHORTCUT: string;
    public constructor();
    public static addWord(param0: Context, param1: string, param2: number, param3: number): void;
    public static addWord(param0: Context, param1: string, param2: number, param3: string, param4: Locale): void;
}
