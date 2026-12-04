import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AutofillValue implements Parcelable {
    public static class: Class<AutofillValue>;
    public static CREATOR: Creator<any>;
    public toString(): string;
    public isToggle(): boolean;
    public equals(param0: Object): boolean;
    public isDate(): boolean;
    public getToggleValue(): boolean;
    public isList(): boolean;
    public describeContents(): number;
    public isText(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getListValue(): number;
    public getDateValue(): number;
    public getTextValue(): CharSequence;
    public hashCode(): number;
    public static forToggle(param0: boolean): AutofillValue;
    public static forText(param0: CharSequence): AutofillValue;
    public static forDate(param0: number): AutofillValue;
    public static forList(param0: number): AutofillValue;
}
