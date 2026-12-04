import Context from '../../android/content/Context';
import Interpolator from '../../android/view/animation/Interpolator';
import Class from '../../java/lang/Class';
export default class Scroller {
    public static class: Class<Scroller>;
    public constructor(param0: Context, param1: Interpolator, param2: boolean);
    public constructor(param0: Context, param1: Interpolator);
    public constructor(param0: Context);
    public getCurrX(): number;
    public abortAnimation(): void;
    public forceFinished(param0: boolean): void;
    public getDuration(): number;
    public timePassed(): number;
    public extendDuration(param0: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number, param4: number): void;
    public getFinalY(): number;
    public getStartY(): number;
    public setFriction(param0: number): void;
    public getCurrVelocity(): number;
    public setFinalY(param0: number): void;
    public getFinalX(): number;
    public isFinished(): boolean;
    public getCurrY(): number;
    public setFinalX(param0: number): void;
    public computeScrollOffset(): boolean;
    public getStartX(): number;
    public fling(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number): void;
}
