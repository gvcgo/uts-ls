import AssetFileDescriptor from '../../android/content/res/AssetFileDescriptor';
import OnJetEventListener from '../../android/media/JetPlayer/OnJetEventListener';
import Handler from '../../android/os/Handler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class JetPlayer {
    public static class: Class<JetPlayer>;
    static OnJetEventListener: typeof OnJetEventListener;
    public queueJetSegmentMuteArray(param0: number, param1: number, param2: number, param3: number, param4: boolean[], param5: number): boolean;
    public setMuteArray(param0: boolean[], param1: boolean): boolean;
    public setEventListener(param0: OnJetEventListener, param1: Handler): void;
    public setMuteFlags(param0: number, param1: boolean): boolean;
    public loadJetFile(param0: string): boolean;
    public play(): boolean;
    public queueJetSegment(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number): boolean;
    public release(): void;
    public setEventListener(param0: OnJetEventListener): void;
    public setMuteFlag(param0: number, param1: boolean, param2: boolean): boolean;
    protected finalize(): void;
    public clone(): Object;
    public loadJetFile(param0: AssetFileDescriptor): boolean;
    public closeJetFile(): boolean;
    public pause(): boolean;
    public triggerClip(param0: number): boolean;
    public clearQueue(): boolean;
    public static getJetPlayer(): JetPlayer;
    public static getMaxTracks(): number;
}
