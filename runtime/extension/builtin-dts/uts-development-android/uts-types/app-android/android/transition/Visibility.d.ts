import Context from '../../android/content/Context';
import Animator from '../../android/animation/Animator';
import ViewGroup from '../../android/view/ViewGroup';
import AttributeSet from '../../android/util/AttributeSet';
import TransitionValues from '../../android/transition/TransitionValues';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
export default class Visibility extends Transition {
    public static class: Class<Visibility>;
    public static MODE_IN: number;
    public static MODE_OUT: number;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor();
    public getMode(): number;
    public captureEndValues(param0: TransitionValues): void;
    public onAppear(param0: ViewGroup, param1: View, param2: TransitionValues, param3: TransitionValues): Animator;
    public isTransitionRequired(param0: TransitionValues, param1: TransitionValues): boolean;
    public setMode(param0: number): void;
    public createAnimator(param0: ViewGroup, param1: TransitionValues, param2: TransitionValues): Animator;
    public onAppear(param0: ViewGroup, param1: TransitionValues, param2: number, param3: TransitionValues, param4: number): Animator;
    public onDisappear(param0: ViewGroup, param1: View, param2: TransitionValues, param3: TransitionValues): Animator;
    public captureStartValues(param0: TransitionValues): void;
    public onDisappear(param0: ViewGroup, param1: TransitionValues, param2: number, param3: TransitionValues, param4: number): Animator;
    public getTransitionProperties(): string[];
    public isVisible(param0: TransitionValues): boolean;
}
