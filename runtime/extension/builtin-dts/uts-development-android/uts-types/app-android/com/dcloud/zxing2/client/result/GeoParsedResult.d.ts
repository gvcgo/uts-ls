import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class GeoParsedResult extends ParsedResult {
    public static class: Class<GeoParsedResult>;
    public constructor(param0: number, param1: number, param2: number, param3: string);
    public getDisplayResult(): string;
    public getLongitude(): number;
    public getLatitude(): number;
    public getGeoURI(): string;
    public getAltitude(): number;
    public getQuery(): string;
}
