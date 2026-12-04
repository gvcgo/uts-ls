import Parcelable from '../../android/os/Parcelable';
import Collection from '../../java/util/Collection';
import Builder from '../../android/telephony/SignalStrengthUpdateRequest/Builder';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SignalStrengthUpdateRequest implements Parcelable {
    public static class: Class<SignalStrengthUpdateRequest>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public isReportingRequestedWhileIdle(): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSignalThresholdInfos(): Collection<any>;
    public describeContents(): number;
    public hashCode(): number;
}
