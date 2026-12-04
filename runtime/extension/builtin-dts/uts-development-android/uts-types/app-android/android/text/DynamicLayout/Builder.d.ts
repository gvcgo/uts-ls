import DynamicLayout from '../../../android/text/DynamicLayout';
import CharSequence from '../../../java/lang/CharSequence';
import { TruncateAt } from '../../../android/text/TextUtils/TruncateAt';
import TextDirectionHeuristic from '../../../android/text/TextDirectionHeuristic';
import TextPaint from '../../../android/text/TextPaint';
import { Alignment } from '../../../android/text/Layout/Alignment';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public setAlignment(param0: Alignment): Builder;
    public setTextDirection(param0: TextDirectionHeuristic): Builder;
    public build(): DynamicLayout;
    public setJustificationMode(param0: number): Builder;
    public setDisplayText(param0: CharSequence): Builder;
    public setUseLineSpacingFromFallbacks(param0: boolean): Builder;
    public setIncludePad(param0: boolean): Builder;
    public setHyphenationFrequency(param0: number): Builder;
    public setEllipsizedWidth(param0: number): Builder;
    public setLineSpacing(param0: number, param1: number): Builder;
    public setBreakStrategy(param0: number): Builder;
    public setEllipsize(param0: TruncateAt): Builder;
    public static obtain(param0: CharSequence, param1: TextPaint, param2: number): Builder;
}
