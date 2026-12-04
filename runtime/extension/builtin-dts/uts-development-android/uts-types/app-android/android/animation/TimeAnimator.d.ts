import TimeListener from '../../android/animation/TimeAnimator/TimeListener';
import Class from '../../java/lang/Class';
import ValueAnimator from '../../android/animation/ValueAnimator';
export default class TimeAnimator extends ValueAnimator {
    public static class: Class<TimeAnimator>;
    static TimeListener: typeof TimeListener;
    public constructor();
    public setCurrentPlayTime(param0: number): void;
    public start(): void;
    public setTimeListener(param0: TimeListener): void;
}
