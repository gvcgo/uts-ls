import PrintWriter from '../../java/io/PrintWriter';
import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import PendingIntent from '../../android/app/PendingIntent';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Icon from '../../android/graphics/drawable/Icon';
export default class RemoteAction implements Parcelable {
    public static class: Class<RemoteAction>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Icon, param1: CharSequence, param2: CharSequence, param3: PendingIntent);
    public dump(param0: string, param1: PrintWriter): void;
    public equals(param0: Object): boolean;
    public setShouldShowIcon(param0: boolean): void;
    public getActionIntent(): PendingIntent;
    public clone(): RemoteAction;
    public getIcon(): Icon;
    public isEnabled(): boolean;
    public setEnabled(param0: boolean): void;
    public describeContents(): number;
    public shouldShowIcon(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public clone(): Object;
    public getTitle(): CharSequence;
    public getContentDescription(): CharSequence;
    public hashCode(): number;
}
