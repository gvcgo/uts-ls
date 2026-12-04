import List from '../../../../java/util/List';
import ThreadLocal from '../../../../java/lang/ThreadLocal';
import Class from '../../../../java/lang/Class';
import ProcessEvent from '../../../../com/taobao/weex/tracing/Stopwatch/ProcessEvent';
export default class Stopwatch {
    public static class: Class<Stopwatch>;
    static ProcessEvent: typeof ProcessEvent;
    public constructor();
    public static tackAndTick(): number;
    public static tack(): number;
    public static nanosToMillis(param0: number): number;
    public static getProcessEvents(): List<any>;
    public static tick(): void;
    public static millisUntilNow(param0: number): number;
    public static split(param0: string): void;
    public static lastTickStamp(): number;
}
