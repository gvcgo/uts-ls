import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Icon from '../../android/graphics/drawable/Icon';
import Parcel from '../../android/os/Parcel';
export default class StatusHints implements Parcelable {
    public static class: Class<StatusHints>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: Icon, param2: Bundle);
    public equals(param0: Object): boolean;
    public getExtras(): Bundle;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getIcon(): Icon;
    public describeContents(): number;
    public hashCode(): number;
}
