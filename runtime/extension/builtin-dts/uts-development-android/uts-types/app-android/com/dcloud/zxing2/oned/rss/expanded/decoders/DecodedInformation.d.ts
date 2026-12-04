import DecodedObject from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedObject';
import Class from '../../../../../../../java/lang/Class';
export default class DecodedInformation extends DecodedObject {
    public static class: Class<DecodedInformation>;
    public constructor(param0: number, param1: string, param2: number);
    public constructor(param0: number, param1: string);
    public isRemaining(): boolean;
    public getRemainingValue(): number;
    public getNewString(): string;
}
