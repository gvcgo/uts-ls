import RectF from '../../android/graphics/RectF';
import Path from '../../android/graphics/Path';
import OrientedBoundingBox from '../../android/gesture/OrientedBoundingBox';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ArrayList from '../../java/util/ArrayList';
export default class GestureStroke {
    public static class: Class<GestureStroke>;
    public boundingBox: RectF;
    public length: number;
    public points: number[];
    public constructor(param0: ArrayList<any>);
    public clone(): Object;
    public getPath(): Path;
    public clearPath(): void;
    public toPath(param0: number, param1: number, param2: number): Path;
    public computeOrientedBoundingBox(): OrientedBoundingBox;
}
