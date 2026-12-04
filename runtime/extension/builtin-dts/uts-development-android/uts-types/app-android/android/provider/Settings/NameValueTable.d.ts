import ContentResolver from '../../../android/content/ContentResolver';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class NameValueTable implements BaseColumns {
    public static class: Class<NameValueTable>;
    public static NAME: string;
    public static VALUE: string;
    public constructor();
    protected static putString(param0: ContentResolver, param1: Uri, param2: string, param3: string): boolean;
    public static getUriFor(param0: Uri, param1: string): Uri;
}
