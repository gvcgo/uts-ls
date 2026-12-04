import Class from '../../../../java/lang/Class';
import Stage from '../../../../android/media/audiofx/DynamicsProcessing/Stage';
export default class Limiter extends Stage {
    public static class: Class<Limiter>;
    public constructor(param0: boolean, param1: boolean, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number);
    public constructor(param0: Limiter);
    public toString(): string;
    public getRatio(): number;
    public getThreshold(): number;
    public setReleaseTime(param0: number): void;
    public setPostGain(param0: number): void;
    public setAttackTime(param0: number): void;
    public setLinkGroup(param0: number): void;
    public setThreshold(param0: number): void;
    public getReleaseTime(): number;
    public getPostGain(): number;
    public setRatio(param0: number): void;
    public getAttackTime(): number;
    public getLinkGroup(): number;
}
