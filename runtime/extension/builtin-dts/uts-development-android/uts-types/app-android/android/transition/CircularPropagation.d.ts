import VisibilityPropagation from '../../android/transition/VisibilityPropagation';
import TransitionValues from '../../android/transition/TransitionValues';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
import ViewGroup from '../../android/view/ViewGroup';
export default class CircularPropagation extends VisibilityPropagation {
    public static class: Class<CircularPropagation>;
    public constructor();
    public getStartDelay(param0: ViewGroup, param1: Transition, param2: TransitionValues, param3: TransitionValues): number;
    public setPropagationSpeed(param0: number): void;
}
