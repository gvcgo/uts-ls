import List from '../../java/util/List';
import AudioProfile from '../../android/media/EncoderProfiles/AudioProfile';
import Class from '../../java/lang/Class';
import VideoProfile from '../../android/media/EncoderProfiles/VideoProfile';
export default class EncoderProfiles {
    public static class: Class<EncoderProfiles>;
    static AudioProfile: typeof AudioProfile;
    static VideoProfile: typeof VideoProfile;
    public constructor();
    public getDefaultDurationSeconds(): number;
    public getRecommendedFileFormat(): number;
    public getAudioProfiles(): List<any>;
    public getVideoProfiles(): List<any>;
}
