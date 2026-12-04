import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import ContentValues from '../../../android/content/ContentValues';
export default class NamedContentValues {
    public static class: Class<NamedContentValues>;
    public uri: Uri;
    public values: ContentValues;
    public constructor(param0: Uri, param1: ContentValues);
}
