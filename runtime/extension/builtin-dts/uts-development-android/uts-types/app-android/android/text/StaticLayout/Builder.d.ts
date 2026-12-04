import StaticLayout from '../../../android/text/StaticLayout';
import CharSequence from '../../../java/lang/CharSequence';
import { TruncateAt } from '../../../android/text/TextUtils/TruncateAt';
import TextDirectionHeuristic from '../../../android/text/TextDirectionHeuristic';
import TextPaint from '../../../android/text/TextPaint';
import { Alignment } from '../../../android/text/Layout/Alignment';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public setIncludePad(param0: boolean): Builder;
    public setBreakStrategy(param0: number): Builder;
    public setTextDirection(param0: TextDirectionHeuristic): Builder;
    public setEllipsize(param0: TruncateAt): Builder;
    public setLineSpacing(param0: number, param1: number): Builder;
    public setText(param0: CharSequence): Builder;
    public setIndents(param0: number[], param1: number[]): Builder;
    public setJustificationMode(param0: number): Builder;
    public setHyphenationFrequency(param0: number): Builder;
    public setUseLineSpacingFromFallbacks(param0: boolean): Builder;
    public setMaxLines(param0: number): Builder;
    public build(): StaticLayout;
    public setEllipsizedWidth(param0: number): Builder;
    public setAlignment(param0: Alignment): Builder;
    public static obtain(param0: CharSequence, param1: number, param2: number, param3: TextPaint, param4: number): Builder;
}
