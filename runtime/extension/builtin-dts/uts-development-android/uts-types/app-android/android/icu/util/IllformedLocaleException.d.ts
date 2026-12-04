import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class IllformedLocaleException extends RuntimeException {
    public static class: Class<IllformedLocaleException>;
    public constructor();
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public getErrorIndex(): number;
}
