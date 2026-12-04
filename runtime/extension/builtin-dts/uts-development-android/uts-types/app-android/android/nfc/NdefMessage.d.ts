import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import NdefRecord from '../../android/nfc/NdefRecord';
export default class NdefMessage implements Parcelable {
    public static class: Class<NdefMessage>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number[]);
    public constructor(param0: NdefRecord[]);
    public constructor(param0: NdefRecord, param1: NdefRecord[]);
    public toString(): string;
    public getByteArrayLength(): number;
    public equals(param0: Object): boolean;
    public toByteArray(): number[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public getRecords(): NdefRecord[];
    public describeContents(): number;
    public hashCode(): number;
}
