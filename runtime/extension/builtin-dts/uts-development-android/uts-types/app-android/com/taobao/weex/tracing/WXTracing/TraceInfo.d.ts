import Class from '../../../../../java/lang/Class';
export default class TraceInfo {
    public static class: Class<TraceInfo>;
    public uiThreadStart: number;
    public rootEventId: number;
    public uiThreadNanos: number;
    public domThreadNanos: number;
    public domQueueTime: number;
    public uiQueueTime: number;
    public domThreadStart: number;
    public constructor();
}
