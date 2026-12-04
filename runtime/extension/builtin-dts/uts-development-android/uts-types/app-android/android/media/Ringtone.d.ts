import Context from '../../android/content/Context';
import AudioAttributes from '../../android/media/AudioAttributes';
import Class from '../../java/lang/Class';
export default class Ringtone {
    public static class: Class<Ringtone>;
    public constructor();
    public getAudioAttributes(): AudioAttributes;
    public setHapticGeneratorEnabled(param0: boolean): boolean;
    public getTitle(param0: Context): string;
    public setVolume(param0: number): void;
    public setLooping(param0: boolean): void;
    public stop(): void;
    public isHapticGeneratorEnabled(): boolean;
    public getVolume(): number;
    public isPlaying(): boolean;
    public play(): void;
    protected finalize(): void;
    public getStreamType(): number;
    public setAudioAttributes(param0: AudioAttributes): void;
    public setStreamType(param0: number): void;
    public isLooping(): boolean;
}
