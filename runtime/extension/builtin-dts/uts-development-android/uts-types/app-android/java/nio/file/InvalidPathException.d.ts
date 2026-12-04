import Class from '../../../java/lang/Class';
import IllegalArgumentException from '../../../java/lang/IllegalArgumentException';
export default class InvalidPathException extends IllegalArgumentException {
    public static class: Class<InvalidPathException>;
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: string, param1: string);
    public getInput(): string;
    public getReason(): string;
    public getMessage(): string;
    public getIndex(): number;
}
