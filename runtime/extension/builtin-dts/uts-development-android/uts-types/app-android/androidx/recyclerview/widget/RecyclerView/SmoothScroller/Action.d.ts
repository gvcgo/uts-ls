import Interpolator from '../../../../../android/view/animation/Interpolator';
import Class from '../../../../../java/lang/Class';
import RecyclerView from '../../../../../androidx/recyclerview/widget/RecyclerView';
export default class Action {
    public static class: Class<Action>;
    public static UNDEFINED_DURATION: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: number, param1: number, param2: number, param3: Interpolator);
    public setDx(param0: number): void;
    public getDuration(): number;
    public update(param0: number, param1: number, param2: number, param3: Interpolator): void;
    public hasJumpTarget(): boolean;
    public getDx(): number;
    public setDy(param0: number): void;
    public setDuration(param0: number): void;
    public getInterpolator(): Interpolator;
    public setInterpolator(param0: Interpolator): void;
    public runIfNecessary(param0: RecyclerView): void;
    public jumpTo(param0: number): void;
    public getDy(): number;
}
