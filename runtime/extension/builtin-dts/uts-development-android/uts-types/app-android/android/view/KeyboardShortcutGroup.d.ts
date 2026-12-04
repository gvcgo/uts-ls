import KeyboardShortcutInfo from '../../android/view/KeyboardShortcutInfo';
import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class KeyboardShortcutGroup implements Parcelable {
    public static class: Class<KeyboardShortcutGroup>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: List<any>);
    public constructor(param0: CharSequence);
    public addItem(param0: KeyboardShortcutInfo): void;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getItems(): List<any>;
    public describeContents(): number;
}
