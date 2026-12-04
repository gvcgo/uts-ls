import Class from '../../../../java/lang/Class';
import MbcBand from '../../../../android/media/audiofx/DynamicsProcessing/MbcBand';
import BandStage from '../../../../android/media/audiofx/DynamicsProcessing/BandStage';
export default class Mbc extends BandStage {
    public static class: Class<Mbc>;
    public constructor(param0: Mbc);
    public constructor(param0: boolean, param1: boolean, param2: number);
    public toString(): string;
    public setBand(param0: number, param1: MbcBand): void;
    public getBand(param0: number): MbcBand;
}
