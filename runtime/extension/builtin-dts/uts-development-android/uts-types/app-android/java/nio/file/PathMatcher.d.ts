import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default interface PathMatcher {
    matches(param0: Path): boolean;
}
