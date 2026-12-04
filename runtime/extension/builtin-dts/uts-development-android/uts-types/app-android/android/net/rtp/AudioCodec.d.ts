import Class from '../../../java/lang/Class';
export default class AudioCodec {
    public static class: Class<AudioCodec>;
    public rtpmap: string;
    public type: number;
    public fmtp: string;
    public static PCMA: AudioCodec;
    public static PCMU: AudioCodec;
    public static GSM: AudioCodec;
    public static GSM_EFR: AudioCodec;
    public static AMR: AudioCodec;
    public static getCodec(param0: number, param1: string, param2: string): AudioCodec;
    public static getCodecs(): AudioCodec[];
}
