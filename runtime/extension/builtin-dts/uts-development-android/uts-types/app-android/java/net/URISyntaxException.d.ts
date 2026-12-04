import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class URISyntaxException extends Exception {
    public static class: Class<URISyntaxException>;
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: string, param1: string);
    public getInput(): string;
    public getReason(): string;
    public getMessage(): string;
    public getIndex(): number;
}
