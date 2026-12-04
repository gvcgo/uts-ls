import Class from '../../../../java/lang/Class';
import LineBreaker from '../../../../android/graphics/text/LineBreaker';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setHyphenationFrequency(param0: number): Builder;
    public build(): LineBreaker;
    public setJustificationMode(param0: number): Builder;
    public setBreakStrategy(param0: number): Builder;
    public setIndents(param0: number[]): Builder;
}
