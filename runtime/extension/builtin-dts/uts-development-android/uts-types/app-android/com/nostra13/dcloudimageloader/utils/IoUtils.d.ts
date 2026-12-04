import OutputStream from '../../../../java/io/OutputStream';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class IoUtils {
    public static class: Class<IoUtils>;
    public static closeSilently(param0: Closeable): void;
    public static copyStream(param0: InputStream, param1: OutputStream): void;
}
