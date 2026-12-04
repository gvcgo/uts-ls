import TextPaint from '../../../../android/text/TextPaint';
import Params from '../../../../android/text/PrecomputedText/Params';
import Builder from '../../../../androidx/core/text/PrecomputedTextCompat/Params/Builder';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import TextDirectionHeuristic from '../../../../android/text/TextDirectionHeuristic';
export default class Params {
    public static class: Class<Params>;
    public mWrapped: Params;
    static Builder: typeof Builder;
    public constructor(param0: Params);
    public constructor(param0: TextPaint, param1: TextDirectionHeuristic, param2: number, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getTextPaint(): TextPaint;
    public getHyphenationFrequency(): number;
    public getTextDirection(): TextDirectionHeuristic;
    public equalsWithoutTextDirection(param0: Params): boolean;
    public getBreakStrategy(): number;
    public hashCode(): number;
}
