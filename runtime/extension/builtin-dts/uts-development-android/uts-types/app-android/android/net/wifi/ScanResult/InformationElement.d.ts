import Parcelable from '../../../../android/os/Parcelable';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import ByteBuffer from '../../../../java/nio/ByteBuffer';
export default class InformationElement implements Parcelable {
    public static class: Class<InformationElement>;
    public static CREATOR: Creator<any>;
    public constructor(param0: InformationElement);
    public equals(param0: Object): boolean;
    public getIdExt(): number;
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBytes(): ByteBuffer;
    public describeContents(): number;
    public hashCode(): number;
}
