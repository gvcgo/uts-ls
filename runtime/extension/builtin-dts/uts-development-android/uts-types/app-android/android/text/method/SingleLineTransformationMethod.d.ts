import ReplacementTransformationMethod from '../../../android/text/method/ReplacementTransformationMethod';
import Class from '../../../java/lang/Class';
export default class SingleLineTransformationMethod extends ReplacementTransformationMethod {
    public static class: Class<SingleLineTransformationMethod>;
    public constructor();
    protected getOriginal(): string[];
    protected getReplacement(): string[];
    public static getInstance(): SingleLineTransformationMethod;
}
