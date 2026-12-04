import TransitionListener from '../../android/transition/Transition/TransitionListener';
import Class from '../../java/lang/Class';
import Transition from '../../android/transition/Transition';
export default class TransitionListenerAdapter implements TransitionListener {
    public static class: Class<TransitionListenerAdapter>;
    public constructor();
    public onTransitionResume(param0: Transition): void;
    public onTransitionCancel(param0: Transition): void;
    public onTransitionPause(param0: Transition): void;
    public onTransitionEnd(param0: Transition): void;
    public onTransitionStart(param0: Transition): void;
}
