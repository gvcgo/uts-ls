import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import SignalStrengthUpdateRequest from '../../../android/telephony/SignalStrengthUpdateRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setReportingRequestedWhileIdle(param0: boolean): Builder;
    public setSignalThresholdInfos(param0: Collection<any>): Builder;
    public build(): SignalStrengthUpdateRequest;
}
