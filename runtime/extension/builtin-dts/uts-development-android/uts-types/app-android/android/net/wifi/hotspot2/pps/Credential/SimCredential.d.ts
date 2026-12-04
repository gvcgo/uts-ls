import Parcelable from '../../../../../../android/os/Parcelable';
import Object from '../../../../../../java/lang/Object';
import Creator from '../../../../../../android/os/Parcelable/Creator';
import Class from '../../../../../../java/lang/Class';
import Parcel from '../../../../../../android/os/Parcel';
export default class SimCredential implements Parcelable {
    public static class: Class<SimCredential>;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: SimCredential);
    public setEapType(param0: number): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getImsi(): string;
    public getEapType(): number;
    public describeContents(): number;
    public setImsi(param0: string): void;
    public hashCode(): number;
}
