import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class VINParsedResult extends ParsedResult {
    public static class: Class<VINParsedResult>;
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string, param5: string, param6: number, param7: string, param8: string);
    public getVehicleDescriptorSection(): string;
    public getVIN(): string;
    public getVehicleAttributes(): string;
    public getCountryCode(): string;
    public getDisplayResult(): string;
    public getModelYear(): number;
    public getSequentialNumber(): string;
    public getWorldManufacturerID(): string;
    public getVehicleIdentifierSection(): string;
    public getPlantCode(): string;
}
