import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
export default class Log {
    public static class: Class<Log>;
    public static DEBUG: number;
    public static ERROR: number;
    public static ASSERT: number;
    public static WARN: number;
    public static VERBOSE: number;
    public static INFO: number;
    public static i(param0: string, param1: string): number;
    public static d(param0: string, param1: string): number;
    public static println(param0: number, param1: string, param2: string): number;
    public static getStackTraceString(param0: Throwable): string;
    public static v(param0: string, param1: string, param2: Throwable): number;
    public static i(param0: string, param1: string, param2: Throwable): number;
    public static w(param0: string, param1: string, param2: Throwable): number;
    public static isLoggable(param0: string, param1: number): boolean;
    public static e(param0: string, param1: string): number;
    public static e(param0: string, param1: string, param2: Throwable): number;
    public static wtf(param0: string, param1: Throwable): number;
    public static wtf(param0: string, param1: string, param2: Throwable): number;
    public static v(param0: string, param1: string): number;
    public static w(param0: string, param1: Throwable): number;
    public static wtf(param0: string, param1: string): number;
    public static w(param0: string, param1: string): number;
    public static d(param0: string, param1: string, param2: Throwable): number;
}
