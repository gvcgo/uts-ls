import Class from '../../java/lang/Class';
export default class SyncParams {
    public static class: Class<SyncParams>;
    public static SYNC_SOURCE_SYSTEM_CLOCK: number;
    public static SYNC_SOURCE_VSYNC: number;
    public static SYNC_SOURCE_DEFAULT: number;
    public static SYNC_SOURCE_AUDIO: number;
    public static AUDIO_ADJUST_MODE_DEFAULT: number;
    public static AUDIO_ADJUST_MODE_STRETCH: number;
    public static AUDIO_ADJUST_MODE_RESAMPLE: number;
    public constructor();
    public getFrameRate(): number;
    public setAudioAdjustMode(param0: number): SyncParams;
    public setFrameRate(param0: number): SyncParams;
    public getTolerance(): number;
    public getAudioAdjustMode(): number;
    public getSyncSource(): number;
    public setSyncSource(param0: number): SyncParams;
    public setTolerance(param0: number): SyncParams;
    public allowDefaults(): SyncParams;
}
