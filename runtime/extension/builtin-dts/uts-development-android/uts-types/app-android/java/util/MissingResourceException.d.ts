import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class MissingResourceException extends RuntimeException {
    public static class: Class<MissingResourceException>;
    public constructor(param0: string, param1: string, param2: string);
    public getKey(): string;
    public getClassName(): string;
}
