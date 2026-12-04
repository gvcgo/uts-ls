import TextPaint from '../../../android/text/TextPaint';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import TextDirectionHeuristic from '../../../android/text/TextDirectionHeuristic';
import Builder from '../../../android/text/PrecomputedText/Params/Builder';
export default class Params {
    public static class: Class<Params>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getTextDirection(): TextDirectionHeuristic;
    public equals(param0: Object): boolean;
    public getTextPaint(): TextPaint;
    public getBreakStrategy(): number;
    public getHyphenationFrequency(): number;
    public hashCode(): number;
}
