import Context from '../../../../android/content/Context';
import ParcelFileDescriptor from '../../../../android/os/ParcelFileDescriptor';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
import AutoCloseable from '../../../../java/lang/AutoCloseable';
import AssetsProvider from '../../../../android/content/res/loader/AssetsProvider';
export default class ResourcesProvider implements AutoCloseable, Closeable {
    public static class: Class<ResourcesProvider>;
    protected finalize(): void;
    public close(): void;
    public static loadFromApk(param0: ParcelFileDescriptor, param1: AssetsProvider): ResourcesProvider;
    public static loadFromSplit(param0: Context, param1: string): ResourcesProvider;
    public static loadFromTable(param0: ParcelFileDescriptor, param1: AssetsProvider): ResourcesProvider;
    public static loadFromDirectory(param0: string, param1: AssetsProvider): ResourcesProvider;
    public static loadFromApk(param0: ParcelFileDescriptor): ResourcesProvider;
    public static empty(param0: AssetsProvider): ResourcesProvider;
}
