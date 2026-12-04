import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import ComponentName from '../../../android/content/ComponentName';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
export default class ChooserTarget implements Parcelable {
    public static class: Class<ChooserTarget>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: Icon, param2: number, param3: ComponentName, param4: Bundle);
    public toString(): string;
    public getScore(): number;
    public getComponentName(): ComponentName;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTitle(): CharSequence;
    public getIcon(): Icon;
    public getIntentExtras(): Bundle;
    public describeContents(): number;
}
