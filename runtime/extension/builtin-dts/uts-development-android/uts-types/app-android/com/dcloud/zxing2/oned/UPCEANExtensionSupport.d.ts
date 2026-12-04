import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import UPCEANExtension5Support from '../../../../com/dcloud/zxing2/oned/UPCEANExtension5Support';
import UPCEANExtension2Support from '../../../../com/dcloud/zxing2/oned/UPCEANExtension2Support';
export default class UPCEANExtensionSupport {
    public static class: Class<UPCEANExtensionSupport>;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: number): Result;
}
