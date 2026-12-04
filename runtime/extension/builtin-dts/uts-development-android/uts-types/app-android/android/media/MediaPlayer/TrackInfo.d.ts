import Parcelable from '../../../android/os/Parcelable';
import MediaFormat from '../../../android/media/MediaFormat';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TrackInfo implements Parcelable {
    public static class: Class<TrackInfo>;
    public static MEDIA_TRACK_TYPE_METADATA: number;
    public static MEDIA_TRACK_TYPE_TIMEDTEXT: number;
    public static MEDIA_TRACK_TYPE_VIDEO: number;
    public static MEDIA_TRACK_TYPE_UNKNOWN: number;
    public static MEDIA_TRACK_TYPE_AUDIO: number;
    public static MEDIA_TRACK_TYPE_SUBTITLE: number;
    public constructor();
    public toString(): string;
    public getLanguage(): string;
    public getFormat(): MediaFormat;
    public describeContents(): number;
    public getTrackType(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
