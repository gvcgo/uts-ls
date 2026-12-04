import Path from '../../../../android/graphics/Path';
import Class from '../../../../java/lang/Class';
export default class PathDataNode {
    public static class: Class<PathDataNode>;
    public mType: string;
    public mParams: number[];
    public constructor(param0: string, param1: number[]);
    public constructor(param0: PathDataNode);
    public interpolatePathDataNode(param0: PathDataNode, param1: PathDataNode, param2: number): void;
    public static nodesToPath(param0: PathDataNode[], param1: Path): void;
}
