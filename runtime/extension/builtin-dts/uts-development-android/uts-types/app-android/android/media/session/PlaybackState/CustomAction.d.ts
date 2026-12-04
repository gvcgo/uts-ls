import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import Builder from '../../../../android/media/session/PlaybackState/CustomAction/Builder';
import CharSequence from '../../../../java/lang/CharSequence';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class CustomAction implements Parcelable {
    public static class: Class<CustomAction>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getIcon(): number;
    public toString(): string;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getName(): CharSequence;
    public getAction(): string;
    public describeContents(): number;
}
