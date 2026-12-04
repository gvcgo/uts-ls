import TextPaint from '../../../../android/text/TextPaint';
import Params from '../../../../android/text/PrecomputedText/Params';
import Class from '../../../../java/lang/Class';
import TextDirectionHeuristic from '../../../../android/text/TextDirectionHeuristic';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Params);
    public constructor(param0: TextPaint);
    public setBreakStrategy(param0: number): Builder;
    public setHyphenationFrequency(param0: number): Builder;
    public setTextDirection(param0: TextDirectionHeuristic): Builder;
    public build(): Params;
}
