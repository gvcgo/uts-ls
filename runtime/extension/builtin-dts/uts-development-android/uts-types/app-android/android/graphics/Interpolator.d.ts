import { Result } from '../../android/graphics/Interpolator/Result';
import Class from '../../java/lang/Class';
export default class Interpolator {
    public static class: Class<Interpolator>;
    static Result: typeof Result;
    public constructor(param0: number);
    public constructor(param0: number, param1: number);
    public timeToValues(param0: number, param1: number[]): Result;
    public setRepeatMirror(param0: number, param1: boolean): void;
    public getKeyFrameCount(): number;
    public setKeyFrame(param0: number, param1: number, param2: number[], param3: number[]): void;
    public reset(param0: number, param1: number): void;
    public timeToValues(param0: number[]): Result;
    protected finalize(): void;
    public getValueCount(): number;
    public reset(param0: number): void;
    public setKeyFrame(param0: number, param1: number, param2: number[]): void;
}
