import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Animator from '../../android/animation/Animator';
export default class StateListAnimator implements Cloneable {
    public static class: Class<StateListAnimator>;
    public constructor();
    public addState(param0: number[], param1: Animator): void;
    public jumpToCurrentState(): void;
    public clone(): Object;
    public clone(): StateListAnimator;
}
