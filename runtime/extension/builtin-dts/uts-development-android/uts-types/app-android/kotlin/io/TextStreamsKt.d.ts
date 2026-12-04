import URL from '../../java/net/URL';
import Sequence from '../../kotlin/sequences/Sequence';
import BufferedWriter from '../../java/io/BufferedWriter';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Reader from '../../java/io/Reader';
import List from '../../java/util/List';
import Charset from '../../java/nio/charset/Charset';
import StringReader from '../../java/io/StringReader';
import Writer from '../../java/io/Writer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import BufferedReader from '../../java/io/BufferedReader';
export default class TextStreamsKt {
    public static class: Class<TextStreamsKt>;
    public static forEachLine(param0: Reader, param1: Function1<any>): void;
    public static readLines(param0: Reader): List<any>;
    public static useLines<T>(param0: Reader, param1: Function1<any>): Object;
    public static readText(param0: Reader): string;
    public static readBytes(param0: URL): number[];
    public static lineSequence(param0: BufferedReader): Sequence<any>;
    public static copyTo(param0: Reader, param1: Writer, param2: number): number;
}
