import RggbChannelVector from '../../../../android/hardware/camera2/params/RggbChannelVector';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class LensShadingMap {
    public static class: Class<LensShadingMap>;
    public static MINIMUM_GAIN_FACTOR: number;
    public constructor();
    public toString(): string;
    public copyGainFactors(param0: number[], param1: number): void;
    public getColumnCount(): number;
    public equals(param0: Object): boolean;
    public getGainFactorVector(param0: number, param1: number): RggbChannelVector;
    public getGainFactorCount(): number;
    public getRowCount(): number;
    public getGainFactor(param0: number, param1: number, param2: number): number;
    public hashCode(): number;
}
