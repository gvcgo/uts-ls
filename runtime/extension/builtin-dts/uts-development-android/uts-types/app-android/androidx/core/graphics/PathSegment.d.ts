import PointF from '../../../android/graphics/PointF';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class PathSegment {
    public static class: Class<PathSegment>;
    public constructor(param0: PointF, param1: number, param2: PointF, param3: number);
    public getStart(): PointF;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getEndFraction(): number;
    public getEnd(): PointF;
    public getStartFraction(): number;
    public hashCode(): number;
}
