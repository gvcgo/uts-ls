import Context from '../../android/content/Context';
import Path from '../../android/graphics/Path';
import AttributeSet from '../../android/util/AttributeSet';
import PathMotion from '../../android/transition/PathMotion';
import Class from '../../java/lang/Class';
export default class ArcMotion extends PathMotion {
    public static class: Class<ArcMotion>;
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
    public setMinimumVerticalAngle(param0: number): void;
    public setMinimumHorizontalAngle(param0: number): void;
    public getMinimumHorizontalAngle(): number;
    public getMinimumVerticalAngle(): number;
    public getPath(param0: number, param1: number, param2: number, param3: number): Path;
    public getMaximumAngle(): number;
    public setMaximumAngle(param0: number): void;
}
