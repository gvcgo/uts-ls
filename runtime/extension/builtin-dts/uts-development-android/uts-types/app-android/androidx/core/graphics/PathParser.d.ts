import Path from '../../../android/graphics/Path';
import ArrayList from '../../../java/util/ArrayList';
import Class from '../../../java/lang/Class';
import PathDataNode from '../../../androidx/core/graphics/PathParser/PathDataNode';
import ExtractFloatResult from '../../../androidx/core/graphics/PathParser/ExtractFloatResult';
export default class PathParser {
    public static class: Class<PathParser>;
    static PathDataNode: typeof PathDataNode;
    public static createPathFromPathData(param0: string): Path;
    public static createNodesFromPathData(param0: string): PathDataNode[];
    public static interpolatePathDataNodes(param0: PathDataNode[], param1: PathDataNode[], param2: PathDataNode[], param3: number): boolean;
    public static updateNodes(param0: PathDataNode[], param1: PathDataNode[]): void;
    public static copyOfRange(param0: number[], param1: number, param2: number): number[];
    public static deepCopyNodes(param0: PathDataNode[]): PathDataNode[];
    public static canMorph(param0: PathDataNode[], param1: PathDataNode[]): boolean;
}
