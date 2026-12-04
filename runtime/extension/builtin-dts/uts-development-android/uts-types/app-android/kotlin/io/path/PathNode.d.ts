import Iterator from '../../../java/util/Iterator';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default class PathNode {
    public static class: Class<PathNode>;
    public constructor(param0: Path, param1: Object | undefined, param2: PathNode | undefined);
    public setContentIterator(param0: Iterator<any> | undefined): void;
    public getKey(): Object | undefined;
    public getParent(): PathNode | undefined;
    public getContentIterator(): Iterator<any> | undefined;
    public getPath(): Path;
}
