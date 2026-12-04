import Throwable from '../../../java/lang/Throwable';
import Charset from '../../../java/nio/charset/Charset';
import Class from '../../../java/lang/Class';
export default class Util {
    public static class: Class<Util>;
    public static UTF_8: Charset;
    public static arrayRangeEquals(param0: number[], param1: number, param2: number[], param3: number, param4: number): boolean;
    public static reverseBytesLong(param0: number): number;
    public static sneakyRethrow(param0: Throwable): void;
    public static checkOffsetAndCount(param0: number, param1: number, param2: number): void;
    public static reverseBytesInt(param0: number): number;
    public static reverseBytesShort(param0: number): number;
}
