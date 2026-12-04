import Limiter from '../../../../android/media/audiofx/DynamicsProcessing/Limiter';
import Mbc from '../../../../android/media/audiofx/DynamicsProcessing/Mbc';
import MbcBand from '../../../../android/media/audiofx/DynamicsProcessing/MbcBand';
import Eq from '../../../../android/media/audiofx/DynamicsProcessing/Eq';
import Class from '../../../../java/lang/Class';
import EqBand from '../../../../android/media/audiofx/DynamicsProcessing/EqBand';
export default class Channel {
    public static class: Class<Channel>;
    public constructor(param0: number, param1: boolean, param2: number, param3: boolean, param4: number, param5: boolean, param6: number, param7: boolean);
    public constructor(param0: Channel);
    public setPreEqBand(param0: number, param1: EqBand): void;
    public toString(): string;
    public setMbcBand(param0: number, param1: MbcBand): void;
    public getMbcBand(param0: number): MbcBand;
    public setInputGain(param0: number): void;
    public setPreEq(param0: Eq): void;
    public getPreEq(): Eq;
    public getPostEq(): Eq;
    public getPreEqBand(param0: number): EqBand;
    public getLimiter(): Limiter;
    public setLimiter(param0: Limiter): void;
    public getPostEqBand(param0: number): EqBand;
    public getInputGain(): number;
    public setPostEq(param0: Eq): void;
    public setPostEqBand(param0: number, param1: EqBand): void;
    public setMbc(param0: Mbc): void;
    public getMbc(): Mbc;
}
