import Context from '../../../android/content/Context';
import AudioStream from '../../../android/net/rtp/AudioStream';
import Class from '../../../java/lang/Class';
export default class AudioGroup {
    public static class: Class<AudioGroup>;
    public static MODE_ON_HOLD: number;
    public static MODE_NORMAL: number;
    public static MODE_ECHO_SUPPRESSION: number;
    public static MODE_MUTED: number;
    public constructor(param0: Context);
    public constructor();
    public getMode(): number;
    protected finalize(): void;
    public sendDtmf(param0: number): void;
    public clear(): void;
    public setMode(param0: number): void;
    public getStreams(): AudioStream[];
}
