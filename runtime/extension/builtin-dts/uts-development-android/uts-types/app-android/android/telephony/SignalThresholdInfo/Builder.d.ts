import SignalThresholdInfo from '../../../android/telephony/SignalThresholdInfo';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setThresholds(param0: number[]): Builder;
    public build(): SignalThresholdInfo;
    public setRadioAccessNetworkType(param0: number): Builder;
    public setSignalMeasurementType(param0: number): Builder;
}
