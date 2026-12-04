import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Effect from '../../../android/media/effect/Effect';
export default interface EffectUpdateListener {
    onEffectUpdated(param0: Effect, param1: Object): void;
}
