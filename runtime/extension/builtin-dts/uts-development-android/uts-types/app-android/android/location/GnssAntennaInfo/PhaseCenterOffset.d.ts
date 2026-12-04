import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class PhaseCenterOffset implements Parcelable {
    public static class: Class<PhaseCenterOffset>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getXOffsetMm(): number;
    public getZOffsetMm(): number;
    public getZOffsetUncertaintyMm(): number;
    public describeContents(): number;
    public getXOffsetUncertaintyMm(): number;
    public getYOffsetMm(): number;
    public getYOffsetUncertaintyMm(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
