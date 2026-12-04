import ReplacementTransformationMethod from '../../../android/text/method/ReplacementTransformationMethod';
import Class from '../../../java/lang/Class';
export default class HideReturnsTransformationMethod extends ReplacementTransformationMethod {
    public static class: Class<HideReturnsTransformationMethod>;
    public constructor();
    protected getOriginal(): string[];
    protected getReplacement(): string[];
    public static getInstance(): HideReturnsTransformationMethod;
}
