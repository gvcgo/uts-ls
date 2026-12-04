import Path from '../../../android/graphics/Path';
import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import BaseInterpolator from '../../../android/view/animation/BaseInterpolator';
export default class PathInterpolator extends BaseInterpolator {
    public static class: Class<PathInterpolator>;
    public constructor(param0: Path);
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getInterpolation(param0: number): number;
}
