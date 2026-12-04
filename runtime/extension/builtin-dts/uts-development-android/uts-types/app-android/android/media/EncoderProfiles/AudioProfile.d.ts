import Class from '../../../java/lang/Class';
export default class AudioProfile {
    public static class: Class<AudioProfile>;
    public constructor();
    public getMediaType(): string;
    public getSampleRate(): number;
    public getChannels(): number;
    public getProfile(): number;
    public getCodec(): number;
    public getBitrate(): number;
}
