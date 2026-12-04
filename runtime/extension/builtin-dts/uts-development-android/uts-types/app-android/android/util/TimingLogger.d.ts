import Class from '../../java/lang/Class';
export default class TimingLogger {
    public static class: Class<TimingLogger>;
    public constructor(param0: string, param1: string);
    public reset(param0: string, param1: string): void;
    public addSplit(param0: string): void;
    public dumpToLog(): void;
    public reset(): void;
}
