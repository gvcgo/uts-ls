import Class from '../../java/lang/Class';
export default class AudioProfile {
    public static class: Class<AudioProfile>;
    public static AUDIO_ENCAPSULATION_TYPE_NONE: number;
    public static AUDIO_ENCAPSULATION_TYPE_IEC61937: number;
    public constructor();
    public getEncapsulationType(): number;
    public toString(): string;
    public getFormat(): number;
    public getChannelMasks(): number[];
    public getSampleRates(): number[];
    public getChannelIndexMasks(): number[];
}
