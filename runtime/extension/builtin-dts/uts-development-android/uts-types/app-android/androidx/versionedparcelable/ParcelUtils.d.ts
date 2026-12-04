import OutputStream from '../../java/io/OutputStream';
import List from '../../java/util/List';
import VersionedParcelable from '../../androidx/versionedparcelable/VersionedParcelable';
import Parcelable from '../../android/os/Parcelable';
import Bundle from '../../android/os/Bundle';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class ParcelUtils {
    public static class: Class<ParcelUtils>;
    public static fromParcelable<T>(param0: Parcelable): VersionedParcelable;
    public static getVersionedParcelableList<T>(param0: Bundle, param1: string): List<any>;
    public static toOutputStream(param0: VersionedParcelable, param1: OutputStream): void;
    public static putVersionedParcelable(param0: Bundle, param1: string, param2: VersionedParcelable): void;
    public static toParcelable(param0: VersionedParcelable): Parcelable;
    public static getVersionedParcelable<T>(param0: Bundle, param1: string): VersionedParcelable;
    public static putVersionedParcelableList(param0: Bundle, param1: string, param2: List<any>): void;
    public static fromInputStream<T>(param0: InputStream): VersionedParcelable;
}
