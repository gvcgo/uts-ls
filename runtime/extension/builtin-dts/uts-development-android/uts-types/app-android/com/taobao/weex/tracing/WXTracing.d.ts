import TraceEvent from '../../../../com/taobao/weex/tracing/WXTracing/TraceEvent';
import AtomicInteger from '../../../../java/util/concurrent/atomic/AtomicInteger';
import TraceInfo from '../../../../com/taobao/weex/tracing/WXTracing/TraceInfo';
import Class from '../../../../java/lang/Class';
export default class WXTracing {
    public static class: Class<WXTracing>;
    static TraceInfo: typeof TraceInfo;
    static TraceEvent: typeof TraceEvent;
    public constructor();
    public static newEvent(param0: string, param1: string, param2: number): TraceEvent;
    public static currentThreadName(): string;
    public static submit(param0: TraceEvent): void;
    public static isAvailable(): boolean;
    public static nextId(): number;
}
