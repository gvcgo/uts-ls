import MeasuredText from '../../../android/graphics/text/MeasuredText';
import Builder from '../../../android/graphics/text/LineBreaker/Builder';
import ParagraphConstraints from '../../../android/graphics/text/LineBreaker/ParagraphConstraints';
import Class from '../../../java/lang/Class';
import Result from '../../../android/graphics/text/LineBreaker/Result';
export default class LineBreaker {
    public static class: Class<LineBreaker>;
    public static HYPHENATION_FREQUENCY_FULL: number;
    public static BREAK_STRATEGY_SIMPLE: number;
    public static JUSTIFICATION_MODE_INTER_WORD: number;
    public static JUSTIFICATION_MODE_NONE: number;
    public static HYPHENATION_FREQUENCY_NORMAL: number;
    public static BREAK_STRATEGY_BALANCED: number;
    public static BREAK_STRATEGY_HIGH_QUALITY: number;
    public static HYPHENATION_FREQUENCY_NONE: number;
    static ParagraphConstraints: typeof ParagraphConstraints;
    static Builder: typeof Builder;
    static Result: typeof Result;
    public computeLineBreaks(param0: MeasuredText, param1: ParagraphConstraints, param2: number): Result;
}
