import Range from '../../../android/util/Range';
import Class from '../../../java/lang/Class';
export default class AudioCapabilities {
    public static class: Class<AudioCapabilities>;
    public getBitrateRange(): Range<any>;
    public isSampleRateSupported(param0: number): boolean;
    public getSupportedSampleRates(): number[];
    public getMaxInputChannelCount(): number;
    public getMinInputChannelCount(): number;
    public getInputChannelCountRanges(): Range<any>[];
    public getSupportedSampleRateRanges(): Range<any>[];
}
