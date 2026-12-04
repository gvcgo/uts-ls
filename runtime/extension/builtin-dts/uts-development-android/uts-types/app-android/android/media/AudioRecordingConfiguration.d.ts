import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import AudioFormat from '../../android/media/AudioFormat';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import AudioDeviceInfo from '../../android/media/AudioDeviceInfo';
import Parcel from '../../android/os/Parcel';
export default class AudioRecordingConfiguration implements Parcelable {
    public static class: Class<AudioRecordingConfiguration>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAudioSource(): number;
    public equals(param0: Object): boolean;
    public getFormat(): AudioFormat;
    public isClientSilenced(): boolean;
    public getClientAudioSource(): number;
    public getAudioDevice(): AudioDeviceInfo;
    public describeContents(): number;
    public getClientEffects(): List<any>;
    public getClientFormat(): AudioFormat;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEffects(): List<any>;
    public getClientAudioSessionId(): number;
    public hashCode(): number;
}
