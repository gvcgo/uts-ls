import EffectUpdateListener from '../../../android/media/effect/EffectUpdateListener';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Effect {
    public static class: Class<Effect>;
    public constructor();
    public apply(param0: number, param1: number, param2: number, param3: number): void;
    public setParameter(param0: string, param1: Object): void;
    public getName(): string;
    public release(): void;
    public setUpdateListener(param0: EffectUpdateListener): void;
}
