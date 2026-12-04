import OnClickAction from '../../../android/service/autofill/OnClickAction';
import Builder from '../../../android/service/autofill/VisibilitySetterAction/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class VisibilitySetterAction implements OnClickAction, Parcelable {
    public static class: Class<VisibilitySetterAction>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
