import MaskFilter from '../../../android/graphics/MaskFilter';
import UpdateAppearance from '../../../android/text/style/UpdateAppearance';
import TextPaint from '../../../android/text/TextPaint';
import CharacterStyle from '../../../android/text/style/CharacterStyle';
import Class from '../../../java/lang/Class';
export default class MaskFilterSpan extends CharacterStyle implements UpdateAppearance {
    public static class: Class<MaskFilterSpan>;
    public constructor(param0: MaskFilter);
    public updateDrawState(param0: TextPaint): void;
    public getMaskFilter(): MaskFilter;
}
