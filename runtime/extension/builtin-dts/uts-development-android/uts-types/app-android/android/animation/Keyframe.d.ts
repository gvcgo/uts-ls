import TimeInterpolator from '../../android/animation/TimeInterpolator';
import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Keyframe implements Cloneable {
    public static class: Class<Keyframe>;
    public constructor();
    public getValue(): Object;
    public clone(): Keyframe;
    public setValue(param0: Object): void;
    public hasValue(): boolean;
    public getFraction(): number;
    public getInterpolator(): TimeInterpolator;
    public clone(): Object;
    public setFraction(param0: number): void;
    public setInterpolator(param0: TimeInterpolator): void;
    public getType(): Class<any>;
    public static ofFloat(param0: number, param1: number): Keyframe;
    public static ofObject(param0: number): Keyframe;
    public static ofFloat(param0: number): Keyframe;
    public static ofInt(param0: number, param1: number): Keyframe;
    public static ofObject(param0: number, param1: Object): Keyframe;
    public static ofInt(param0: number): Keyframe;
}
