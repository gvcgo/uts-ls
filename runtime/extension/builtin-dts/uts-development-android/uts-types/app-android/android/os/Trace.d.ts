import Class from '../../java/lang/Class';
export default class Trace {
    public static class: Class<Trace>;
    public static beginSection(param0: string): void;
    public static beginAsyncSection(param0: string, param1: number): void;
    public static endAsyncSection(param0: string, param1: number): void;
    public static isEnabled(): boolean;
    public static setCounter(param0: string, param1: number): void;
    public static endSection(): void;
}
