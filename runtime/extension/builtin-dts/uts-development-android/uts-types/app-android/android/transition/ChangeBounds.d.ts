import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import TransitionValues from '../../android/transition/TransitionValues';
import Class from '../../java/lang/Class';
import Animator from '../../android/animation/Animator';
import Transition from '../../android/transition/Transition';
import ViewGroup from '../../android/view/ViewGroup';
export default class ChangeBounds extends Transition {
    public static class: Class<ChangeBounds>;
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
    public captureEndValues(param0: TransitionValues): void;
    public getResizeClip(): boolean;
    public setResizeClip(param0: boolean): void;
    public setReparent(param0: boolean): void;
    public captureStartValues(param0: TransitionValues): void;
    public getTransitionProperties(): string[];
    public createAnimator(param0: ViewGroup, param1: TransitionValues, param2: TransitionValues): Animator;
}
