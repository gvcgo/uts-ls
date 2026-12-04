import Class from '../../../java/lang/Class';
import TimeAnimator from '../../../android/animation/TimeAnimator';
export default interface TimeListener {
    onTimeUpdate(param0: TimeAnimator, param1: number, param2: number): void;
}
