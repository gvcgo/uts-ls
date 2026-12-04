import Class from '../../../../java/lang/Class';
import EqBand from '../../../../android/media/audiofx/DynamicsProcessing/EqBand';
import BandStage from '../../../../android/media/audiofx/DynamicsProcessing/BandStage';
export default class Eq extends BandStage {
    public static class: Class<Eq>;
    public constructor(param0: boolean, param1: boolean, param2: number);
    public constructor(param0: Eq);
    public toString(): string;
    public setBand(param0: number, param1: EqBand): void;
    public getBand(param0: number): EqBand;
}
