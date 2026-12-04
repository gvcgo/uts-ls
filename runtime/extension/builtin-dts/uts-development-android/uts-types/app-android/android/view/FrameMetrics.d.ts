import Class from '../../java/lang/Class';
export default class FrameMetrics {
    public static class: Class<FrameMetrics>;
    public static VSYNC_TIMESTAMP: number;
    public static TOTAL_DURATION: number;
    public static GPU_DURATION: number;
    public static FIRST_DRAW_FRAME: number;
    public static LAYOUT_MEASURE_DURATION: number;
    public static INTENDED_VSYNC_TIMESTAMP: number;
    public static INPUT_HANDLING_DURATION: number;
    public static SYNC_DURATION: number;
    public static DRAW_DURATION: number;
    public static UNKNOWN_DELAY_DURATION: number;
    public static ANIMATION_DURATION: number;
    public static DEADLINE: number;
    public static COMMAND_ISSUE_DURATION: number;
    public static SWAP_BUFFERS_DURATION: number;
    public constructor(param0: FrameMetrics);
    public getMetric(param0: number): number;
}
