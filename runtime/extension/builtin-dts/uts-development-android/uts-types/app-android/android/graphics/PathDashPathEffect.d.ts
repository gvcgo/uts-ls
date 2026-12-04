import Path from '../../android/graphics/Path';
import PathEffect from '../../android/graphics/PathEffect';
import Class from '../../java/lang/Class';
import { Style } from '../../android/graphics/PathDashPathEffect/Style';
export default class PathDashPathEffect extends PathEffect {
    public static class: Class<PathDashPathEffect>;
    static Style: typeof Style;
    public constructor(param0: Path, param1: number, param2: number, param3: Style);
}
