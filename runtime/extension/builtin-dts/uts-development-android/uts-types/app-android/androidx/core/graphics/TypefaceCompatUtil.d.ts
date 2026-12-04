import Context from '../../../android/content/Context';
import CancellationSignal from '../../../android/os/CancellationSignal';
import Uri from '../../../android/net/Uri';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import File from '../../../java/io/File';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import Closeable from '../../../java/io/Closeable';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
import Resources from '../../../android/content/res/Resources';
export default class TypefaceCompatUtil {
    public static class: Class<TypefaceCompatUtil>;
    public static copyToFile(param0: File, param1: InputStream): boolean;
    public static copyToFile(param0: File, param1: Resources, param2: number): boolean;
    public static closeQuietly(param0: Closeable): void;
    public static readFontInfoIntoByteBuffer(param0: Context, param1: FontInfo[], param2: CancellationSignal): Map<any, any>;
    public static getTempFile(param0: Context): File;
    public static mmap(param0: Context, param1: CancellationSignal, param2: Uri): ByteBuffer;
    public static copyToDirectBuffer(param0: Context, param1: Resources, param2: number): ByteBuffer;
}
