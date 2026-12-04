import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CellIdentity implements Parcelable {
    public static class: Class<CellIdentity>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getOperatorAlphaShort(): CharSequence;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getOperatorAlphaLong(): CharSequence;
    public hashCode(): number;
}
