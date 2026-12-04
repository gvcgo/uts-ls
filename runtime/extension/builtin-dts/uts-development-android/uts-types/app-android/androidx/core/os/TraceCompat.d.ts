import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
export default class TraceCompat {
    public static class: Class<TraceCompat>;
    public static beginSection(param0: string): void;
    public static setCounter(param0: string, param1: number): void;
    public static isEnabled(): boolean;
    public static beginAsyncSection(param0: string, param1: number): void;
    public static endAsyncSection(param0: string, param1: number): void;
    public static endSection(): void;
}
