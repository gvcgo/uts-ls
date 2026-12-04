import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class MediaSyncEvent implements Parcelable {
    public static class: Class<MediaSyncEvent>;
    public static CREATOR: Creator<any>;
    public static SYNC_EVENT_NONE: number;
    public static SYNC_EVENT_PRESENTATION_COMPLETE: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getAudioSessionId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public setAudioSessionId(param0: number): MediaSyncEvent;
    public getType(): number;
    public hashCode(): number;
    public static createEvent(param0: number): MediaSyncEvent;
}
