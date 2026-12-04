import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class KeyboardShortcutInfo implements Parcelable {
    public static class: Class<KeyboardShortcutInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: string, param2: number);
    public constructor(param0: CharSequence, param1: number, param2: number);
    public getKeycode(): number;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBaseCharacter(): string;
    public getModifiers(): number;
    public describeContents(): number;
}
