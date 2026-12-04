import Scene from '../../android/transition/Scene';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
import ViewGroup from '../../android/view/ViewGroup';
export default class TransitionManager {
    public static class: Class<TransitionManager>;
    public constructor();
    public setTransition(param0: Scene, param1: Scene, param2: Transition): void;
    public setTransition(param0: Scene, param1: Transition): void;
    public transitionTo(param0: Scene): void;
    public static go(param0: Scene, param1: Transition): void;
    public static go(param0: Scene): void;
    public static beginDelayedTransition(param0: ViewGroup): void;
    public static beginDelayedTransition(param0: ViewGroup, param1: Transition): void;
    public static endTransitions(param0: ViewGroup): void;
}
