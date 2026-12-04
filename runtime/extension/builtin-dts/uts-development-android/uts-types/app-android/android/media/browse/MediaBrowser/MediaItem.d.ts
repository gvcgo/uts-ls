import MediaDescription from '../../../../android/media/MediaDescription';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class MediaItem implements Parcelable {
    public static class: Class<MediaItem>;
    public static CREATOR: Creator<any>;
    public static FLAG_PLAYABLE: number;
    public static FLAG_BROWSABLE: number;
    public constructor(param0: MediaDescription, param1: number);
    public toString(): string;
    public getFlags(): number;
    public isBrowsable(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isPlayable(): boolean;
    public getDescription(): MediaDescription;
    public getMediaId(): string;
    public describeContents(): number;
}
