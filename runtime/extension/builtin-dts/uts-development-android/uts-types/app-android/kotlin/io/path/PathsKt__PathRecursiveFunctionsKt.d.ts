import Function3 from '../../../kotlin/jvm/functions/Function3';
import WhenMappings from '../../../kotlin/io/path/PathsKt__PathRecursiveFunctionsKt/WhenMappings';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
import PathsKt__PathReadWriteKt from '../../../kotlin/io/path/PathsKt__PathReadWriteKt';
export default class PathsKt__PathRecursiveFunctionsKt extends PathsKt__PathReadWriteKt {
    public static class: Class<PathsKt__PathRecursiveFunctionsKt>;
    static WhenMappings: typeof WhenMappings;
    public constructor();
    public static copyToRecursively(param0: Path, param1: Path, param2: Function3<any>, param3: boolean, param4: Function3<any>): Path;
    public static deleteRecursively(param0: Path): void;
    public static copyToRecursively(param0: Path, param1: Path, param2: Function3<any>, param3: boolean, param4: boolean): Path;
}
