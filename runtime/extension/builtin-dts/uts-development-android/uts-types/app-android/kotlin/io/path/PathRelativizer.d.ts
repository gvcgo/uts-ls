import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default class PathRelativizer {
    public static class: Class<PathRelativizer>;
    public static INSTANCE: PathRelativizer;
    public static tryRelativeTo(param0: Path, param1: Path): Path;
}
