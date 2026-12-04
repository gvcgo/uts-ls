import DecodedChar from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedChar';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import CurrentParsingState from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/CurrentParsingState';
import DecodedInformation from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedInformation';
import BlockParsedResult from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/BlockParsedResult';
import DecodedNumeric from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedNumeric';
import StringBuilder from '../../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../../java/lang/Class';
export default class GeneralAppIdDecoder {
    public static class: Class<GeneralAppIdDecoder>;
    public constructor(param0: BitArray);
    public extractNumericValueFromBitArray(param0: number, param1: number): number;
    public decodeGeneralPurposeField(param0: number, param1: string): DecodedInformation;
    public decodeAllCodes(param0: StringBuilder, param1: number): string;
    public static extractNumericValueFromBitArray(param0: BitArray, param1: number, param2: number): number;
}
