import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
import Builder from '../../android/net/Uri/Builder';
export default class ContentUris {
    public static class: Class<ContentUris>;
    public constructor();
    public static removeId(param0: Uri): Uri;
    public static parseId(param0: Uri): number;
    public static withAppendedId(param0: Uri, param1: number): Uri;
    public static appendId(param0: Builder, param1: number): Builder;
}
