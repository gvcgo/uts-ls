import TransitionValues from '../../android/transition/TransitionValues';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
import ViewGroup from '../../android/view/ViewGroup';
export default class TransitionPropagation {
    public static class: Class<TransitionPropagation>;
    public constructor();
    public getStartDelay(param0: ViewGroup, param1: Transition, param2: TransitionValues, param3: TransitionValues): number;
    public captureValues(param0: TransitionValues): void;
    public getPropagationProperties(): string[];
}
