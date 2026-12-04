import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class ErrorManager {
    public static class: Class<ErrorManager>;
    public static CLOSE_FAILURE: number;
    public static WRITE_FAILURE: number;
    public static OPEN_FAILURE: number;
    public static GENERIC_FAILURE: number;
    public static FLUSH_FAILURE: number;
    public static FORMAT_FAILURE: number;
    public constructor();
    public error(param0: string, param1: Exception, param2: number): void;
}
