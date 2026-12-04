import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import AutofillId from '../../../android/view/autofill/AutofillId';
import AssistStructure from '../../../android/app/assist/AssistStructure';
import Parcel from '../../../android/os/Parcel';
export default class FillContext implements Parcelable {
    public static class: Class<FillContext>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFocusedId(): AutofillId;
    public getRequestId(): number;
    public getStructure(): AssistStructure;
    public describeContents(): number;
}
