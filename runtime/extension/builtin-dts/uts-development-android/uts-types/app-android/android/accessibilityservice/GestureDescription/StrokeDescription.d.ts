import Path from '../../../android/graphics/Path';
import Class from '../../../java/lang/Class';
export default class StrokeDescription {
    public static class: Class<StrokeDescription>;
    public constructor(param0: Path, param1: number, param2: number);
    public constructor(param0: Path, param1: number, param2: number, param3: boolean);
    public willContinue(): boolean;
    public getDuration(): number;
    public continueStroke(param0: Path, param1: number, param2: number, param3: boolean): StrokeDescription;
    public getPath(): Path;
    public getStartTime(): number;
}
