import Class from '../../../java/lang/Class';
import Animatable from '../../../android/graphics/drawable/Animatable';
import AnimationCallback from '../../../android/graphics/drawable/Animatable2/AnimationCallback';
export default interface Animatable2 extends Animatable {
    static AnimationCallback: typeof AnimationCallback;
    unregisterAnimationCallback(param0: AnimationCallback): boolean;
    registerAnimationCallback(param0: AnimationCallback): void;
    clearAnimationCallbacks(): void;
}
