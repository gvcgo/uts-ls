import Path from '../../android/graphics/Path';
import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import PathMotion from '../../android/transition/PathMotion';
import Class from '../../java/lang/Class';
export default class PatternPathMotion extends PathMotion {
    public static class: Class<PatternPathMotion>;
    public constructor(param0: Path);
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
    public getPatternPath(): Path;
    public getPath(param0: number, param1: number, param2: number, param3: number): Path;
    public setPatternPath(param0: Path): void;
}
