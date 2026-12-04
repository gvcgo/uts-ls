import TraceEvent from '../../../../com/taobao/weex/tracing/WXTracing/TraceEvent';
import Class from '../../../../java/lang/Class';
export default interface ITracingAdapter {
    submitTracingEvent(param0: TraceEvent): void;
    disable(): void;
    enable(): void;
}
