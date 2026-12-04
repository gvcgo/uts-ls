import OutputStream from '../../../java/io/OutputStream';
import CharSequence from '../../../java/lang/CharSequence';
import BufferedWriter from '../../../java/io/BufferedWriter';
import OpenOption from '../../../java/nio/file/OpenOption';
import Sequence from '../../../kotlin/sequences/Sequence';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import InputStreamReader from '../../../java/io/InputStreamReader';
import Iterable from '../../../java/lang/Iterable';
import List from '../../../java/util/List';
import Charset from '../../../java/nio/charset/Charset';
import OutputStreamWriter from '../../../java/io/OutputStreamWriter';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import BufferedReader from '../../../java/io/BufferedReader';
import Path from '../../../java/nio/file/Path';
import InputStream from '../../../java/io/InputStream';
export default class PathsKt__PathReadWriteKt {
    public static class: Class<PathsKt__PathReadWriteKt>;
    public constructor();
    public static writeText(param0: Path, param1: CharSequence, param2: Charset, param3: OpenOption[]): void;
    public static readText(param0: Path, param1: Charset): string;
    public static appendText(param0: Path, param1: CharSequence, param2: Charset): void;
}
