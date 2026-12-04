import TextPaint from '../../../android/text/TextPaint';
import Class from '../../../java/lang/Class';
export default class CharacterStyle {
    public static class: Class<CharacterStyle>;
    public constructor();
    public updateDrawState(param0: TextPaint): void;
    public getUnderlying(): CharacterStyle;
    public static wrap(param0: CharacterStyle): CharacterStyle;
}
