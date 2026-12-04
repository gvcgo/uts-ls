import List from '../../../../java/util/List';
import CharSequence from '../../../../java/lang/CharSequence';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import MandatoryStreamInformation from '../../../../android/hardware/camera2/params/MandatoryStreamCombination/MandatoryStreamInformation';
export default class MandatoryStreamCombination {
    public static class: Class<MandatoryStreamCombination>;
    static MandatoryStreamInformation: typeof MandatoryStreamInformation;
    public constructor();
    public equals(param0: Object): boolean;
    public isReprocessable(): boolean;
    public getStreamsInformation(): List<any>;
    public getDescription(): CharSequence;
    public hashCode(): number;
}
