import Path from '../../../../android/graphics/Path';
import Interpolator from '../../../../android/view/animation/Interpolator';
import Class from '../../../../java/lang/Class';
export default class PathInterpolatorApi14 implements Interpolator {
    public static class: Class<PathInterpolatorApi14>;
    public constructor(param0: Path);
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getInterpolation(param0: number): number;
}
