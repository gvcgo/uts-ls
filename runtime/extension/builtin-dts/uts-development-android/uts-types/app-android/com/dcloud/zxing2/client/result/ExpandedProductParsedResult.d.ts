import Map from '../../../../../java/util/Map';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class ExpandedProductParsedResult extends ParsedResult {
    public static class: Class<ExpandedProductParsedResult>;
    public static KILOGRAM: string;
    public static POUND: string;
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string, param5: string, param6: string, param7: string, param8: string, param9: string, param10: string, param11: string, param12: string, param13: string, param14: Map<any, any>);
    public getSscc(): string;
    public getWeightIncrement(): string;
    public getProductionDate(): string;
    public getBestBeforeDate(): string;
    public getPackagingDate(): string;
    public getPriceCurrency(): string;
    public getPrice(): string;
    public getDisplayResult(): string;
    public getExpirationDate(): string;
    public getLotNumber(): string;
    public getProductID(): string;
    public hashCode(): number;
    public getPriceIncrement(): string;
    public equals(param0: Object): boolean;
    public getWeight(): string;
    public getWeightType(): string;
    public getRawText(): string;
    public getUncommonAIs(): Map<any, any>;
}
