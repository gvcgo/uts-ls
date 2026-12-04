import Parcelable from '../../android/os/Parcelable';
import Set from '../../java/util/Set';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import Session2Command from '../../android/media/Session2Command';
export default class Session2CommandGroup implements Parcelable {
    public static class: Class<Session2CommandGroup>;
    public static CREATOR: Creator<any>;
    public constructor();
    public hasCommand(param0: number): boolean;
    public getCommands(): Set<any>;
    public hasCommand(param0: Session2Command): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
