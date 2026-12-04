import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PlaybackParams implements Parcelable {
    public static class: Class<PlaybackParams>;
    public static AUDIO_FALLBACK_MODE_FAIL: number;
    public static CREATOR: Creator<any>;
    public static AUDIO_FALLBACK_MODE_MUTE: number;
    public static AUDIO_FALLBACK_MODE_DEFAULT: number;
    public constructor();
    public getAudioFallbackMode(): number;
    public getPitch(): number;
    public allowDefaults(): PlaybackParams;
    public describeContents(): number;
    public setSpeed(param0: number): PlaybackParams;
    public setPitch(param0: number): PlaybackParams;
    public writeToParcel(param0: Parcel, param1: number): void;
    public setAudioFallbackMode(param0: number): PlaybackParams;
    public getSpeed(): number;
}
