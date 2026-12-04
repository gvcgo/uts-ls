import EffectFactory from '../../../android/media/effect/EffectFactory';
import Class from '../../../java/lang/Class';
export default class EffectContext {
    public static class: Class<EffectContext>;
    public getFactory(): EffectFactory;
    public release(): void;
    public static createWithCurrentGlContext(): EffectContext;
}
