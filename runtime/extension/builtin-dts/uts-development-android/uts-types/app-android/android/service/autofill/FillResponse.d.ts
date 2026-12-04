import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/service/autofill/FillResponse/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FillResponse implements Parcelable {
    public static class: Class<FillResponse>;
    public static FLAG_DISABLE_ACTIVITY_ONLY: number;
    public static CREATOR: Creator<any>;
    public static FLAG_TRACK_CONTEXT_COMMITED: number;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
