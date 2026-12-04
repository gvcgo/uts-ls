import Context from '../../android/content/Context';
import Visibility from '../../android/transition/Visibility';
import AttributeSet from '../../android/util/AttributeSet';
import TransitionValues from '../../android/transition/TransitionValues';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Animator from '../../android/animation/Animator';
import ViewGroup from '../../android/view/ViewGroup';
export default class Slide extends Visibility {
    public static class: Class<Slide>;
    public constructor(param0: number);
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
    public getSlideEdge(): number;
    public onAppear(param0: ViewGroup, param1: TransitionValues, param2: number, param3: TransitionValues, param4: number): Animator;
    public captureEndValues(param0: TransitionValues): void;
    public onAppear(param0: ViewGroup, param1: View, param2: TransitionValues, param3: TransitionValues): Animator;
    public onDisappear(param0: ViewGroup, param1: View, param2: TransitionValues, param3: TransitionValues): Animator;
    public captureStartValues(param0: TransitionValues): void;
    public setSlideEdge(param0: number): void;
    public onDisappear(param0: ViewGroup, param1: TransitionValues, param2: number, param3: TransitionValues, param4: number): Animator;
}
