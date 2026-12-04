import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class ParseException extends RuntimeException {
    public static class: Class<ParseException>;
    public response: string;
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable);
}
