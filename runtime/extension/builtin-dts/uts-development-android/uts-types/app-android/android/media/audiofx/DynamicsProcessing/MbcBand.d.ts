import BandBase from '../../../../android/media/audiofx/DynamicsProcessing/BandBase';
import Class from '../../../../java/lang/Class';
export default class MbcBand extends BandBase {
    public static class: Class<MbcBand>;
    public constructor(param0: boolean, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number, param10: number);
    public constructor(param0: MbcBand);
    public toString(): string;
    public setExpanderRatio(param0: number): void;
    public getRatio(): number;
    public setKneeWidth(param0: number): void;
    public getThreshold(): number;
    public setReleaseTime(param0: number): void;
    public setPostGain(param0: number): void;
    public setNoiseGateThreshold(param0: number): void;
    public getExpanderRatio(): number;
    public setAttackTime(param0: number): void;
    public setThreshold(param0: number): void;
    public getNoiseGateThreshold(): number;
    public getReleaseTime(): number;
    public getPostGain(): number;
    public setRatio(param0: number): void;
    public setPreGain(param0: number): void;
    public getKneeWidth(): number;
    public getPreGain(): number;
    public getAttackTime(): number;
}
