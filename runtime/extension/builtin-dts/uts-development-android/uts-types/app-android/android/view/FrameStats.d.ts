import Class from '../../java/lang/Class';
export default class FrameStats {
    public static class: Class<FrameStats>;
    public static UNDEFINED_TIME_NANO: number;
    public constructor();
    public getRefreshPeriodNano(): number;
    public getStartTimeNano(): number;
    public getFrameCount(): number;
    public getEndTimeNano(): number;
    public getFramePresentedTimeNano(param0: number): number;
}
