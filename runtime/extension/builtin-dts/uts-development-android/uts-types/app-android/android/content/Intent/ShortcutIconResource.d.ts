import Context from '../../../android/content/Context';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ShortcutIconResource implements Parcelable {
    public static class: Class<ShortcutIconResource>;
    public resourceName: string;
    public packageName: string;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public static fromContext(param0: Context, param1: number): ShortcutIconResource;
}
