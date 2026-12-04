import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class NotificationChannelGroup implements Parcelable {
    public static class: Class<NotificationChannelGroup>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: CharSequence);
    public getId(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDescription(): string;
    public isBlocked(): boolean;
    public setDescription(param0: string): void;
    public describeContents(): number;
    public getChannels(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public clone(): NotificationChannelGroup;
    public clone(): Object;
    public getName(): CharSequence;
    public hashCode(): number;
}
