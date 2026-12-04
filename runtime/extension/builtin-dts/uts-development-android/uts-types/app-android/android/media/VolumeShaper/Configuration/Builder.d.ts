import Configuration from '../../../../android/media/VolumeShaper/Configuration';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: Configuration);
    public setInterpolatorType(param0: number): Builder;
    public setCurve(param0: number[], param1: number[]): Builder;
    public setDuration(param0: number): Builder;
    public reflectTimes(): Builder;
    public scaleToEndVolume(param0: number): Builder;
    public scaleToStartVolume(param0: number): Builder;
    public invertVolumes(): Builder;
    public build(): Configuration;
}
