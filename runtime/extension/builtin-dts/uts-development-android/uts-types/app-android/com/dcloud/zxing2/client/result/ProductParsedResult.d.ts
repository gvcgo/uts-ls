import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class ProductParsedResult extends ParsedResult {
    public static class: Class<ProductParsedResult>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public getNormalizedProductID(): string;
    public getDisplayResult(): string;
    public getProductID(): string;
}
