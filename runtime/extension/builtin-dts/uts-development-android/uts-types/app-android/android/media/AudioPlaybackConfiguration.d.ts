import Parcelable from '../../android/os/Parcelable';
import AudioAttributes from '../../android/media/AudioAttributes';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import AudioDeviceInfo from '../../android/media/AudioDeviceInfo';
import Parcel from '../../android/os/Parcel';
export default class AudioPlaybackConfiguration implements Parcelable {
    public static class: Class<AudioPlaybackConfiguration>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAudioAttributes(): AudioAttributes;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAudioDeviceInfo(): AudioDeviceInfo;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
