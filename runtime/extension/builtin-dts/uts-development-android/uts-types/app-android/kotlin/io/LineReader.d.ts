import CharBuffer from '../../java/nio/CharBuffer';
import CharsetDecoder from '../../java/nio/charset/CharsetDecoder';
import ByteBuffer from '../../java/nio/ByteBuffer';
import Charset from '../../java/nio/charset/Charset';
import StringBuilder from '../../java/lang/StringBuilder';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class LineReader {
    public static class: Class<LineReader>;
    public static INSTANCE: LineReader;
    public static readLine(param0: InputStream, param1: Charset): string;
}
