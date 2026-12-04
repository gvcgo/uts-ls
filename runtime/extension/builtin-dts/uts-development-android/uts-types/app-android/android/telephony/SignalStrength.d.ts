import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SignalStrength implements Parcelable {
    public static class: Class<SignalStrength>;
    public static INVALID: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: SignalStrength);
    public toString(): string;
    public getTimestampMillis(): number;
    public equals(param0: Object): boolean;
    public isGsm(): boolean;
    public getGsmSignalStrength(): number;
    public getLevel(): number;
    public getCdmaEcio(): number;
    public describeContents(): number;
    public getCellSignalStrengths(): List<any>;
    public getEvdoEcio(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEvdoDbm(): number;
    public getCellSignalStrengths<T>(param0: Class<any>): List<any>;
    public getGsmBitErrorRate(): number;
    public getCdmaDbm(): number;
    public getEvdoSnr(): number;
    public hashCode(): number;
}
