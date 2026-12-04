import OutputStream from '../../java/io/OutputStream';
import BufferedInputStream from '../../java/io/BufferedInputStream';
import BufferedWriter from '../../java/io/BufferedWriter';
import InputStreamReader from '../../java/io/InputStreamReader';
import BufferedOutputStream from '../../java/io/BufferedOutputStream';
import ByteArrayInputStream from '../../java/io/ByteArrayInputStream';
import Charset from '../../java/nio/charset/Charset';
import ByteIterator from '../../kotlin/collections/ByteIterator';
import OutputStreamWriter from '../../java/io/OutputStreamWriter';
import Class from '../../java/lang/Class';
import BufferedReader from '../../java/io/BufferedReader';
import InputStream from '../../java/io/InputStream';
export default class ByteStreamsKt {
    public static class: Class<ByteStreamsKt>;
    public static copyTo(param0: InputStream, param1: OutputStream, param2: number): number;
    public static iterator(param0: BufferedInputStream): ByteIterator;
    public static readBytes(param0: InputStream, param1: number): number[];
    public static readBytes(param0: InputStream): number[];
}
