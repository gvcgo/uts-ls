import Parcelable from '../../../../android/os/Parcelable';
import AudioAttributes from '../../../../android/media/AudioAttributes';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class PlaybackInfo implements Parcelable {
    public static class: Class<PlaybackInfo>;
    public static PLAYBACK_TYPE_LOCAL: number;
    public static CREATOR: Creator<any>;
    public static PLAYBACK_TYPE_REMOTE: number;
    public constructor();
    public getVolumeControl(): number;
    public getAudioAttributes(): AudioAttributes;
    public toString(): string;
    public getMaxVolume(): number;
    public getVolumeControlId(): string;
    public describeContents(): number;
    public getPlaybackType(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCurrentVolume(): number;
}
