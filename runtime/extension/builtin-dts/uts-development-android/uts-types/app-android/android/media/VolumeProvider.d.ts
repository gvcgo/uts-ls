import Class from '../../java/lang/Class';
export default class VolumeProvider {
    public static class: Class<VolumeProvider>;
    public static VOLUME_CONTROL_FIXED: number;
    public static VOLUME_CONTROL_ABSOLUTE: number;
    public static VOLUME_CONTROL_RELATIVE: number;
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: number, param1: number, param2: number, param3: string);
    public getVolumeControl(): number;
    public getMaxVolume(): number;
    public onAdjustVolume(param0: number): void;
    public setCurrentVolume(param0: number): void;
    public getVolumeControlId(): string;
    public getCurrentVolume(): number;
    public onSetVolumeTo(param0: number): void;
}
