import Class from '../../../java/lang/Class';
import IllegalArgumentException from '../../../java/lang/IllegalArgumentException';
export default class PatternSyntaxException extends IllegalArgumentException {
    public static class: Class<PatternSyntaxException>;
    public constructor(param0: string, param1: string, param2: number);
    public getPattern(): string;
    public getDescription(): string;
    public getMessage(): string;
    public getIndex(): number;
}
