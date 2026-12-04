import List from '../../../java/util/List';
import PerformancePoint from '../../../android/media/MediaCodecInfo/VideoCapabilities/PerformancePoint';
import Range from '../../../android/util/Range';
import Class from '../../../java/lang/Class';
export default class VideoCapabilities {
    public static class: Class<VideoCapabilities>;
    static PerformancePoint: typeof PerformancePoint;
    public getBitrateRange(): Range<any>;
    public getSupportedPerformancePoints(): List<any>;
    public areSizeAndRateSupported(param0: number, param1: number, param2: number): boolean;
    public getHeightAlignment(): number;
    public getSupportedWidths(): Range<any>;
    public getSupportedWidthsFor(param0: number): Range<any>;
    public getSupportedFrameRates(): Range<any>;
    public getAchievableFrameRatesFor(param0: number, param1: number): Range<any>;
    public getSupportedHeights(): Range<any>;
    public isSizeSupported(param0: number, param1: number): boolean;
    public getSupportedFrameRatesFor(param0: number, param1: number): Range<any>;
    public getWidthAlignment(): number;
    public getSupportedHeightsFor(param0: number): Range<any>;
}
