import Bundle from '../../../android/os/Bundle';
import CellLocation from '../../../android/telephony/CellLocation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CdmaCellLocation extends CellLocation {
    public static class: Class<CdmaCellLocation>;
    public constructor();
    public constructor(param0: Bundle);
    public setCellLocationData(param0: number, param1: number, param2: number, param3: number, param4: number): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getSystemId(): number;
    public getBaseStationId(): number;
    public getBaseStationLatitude(): number;
    public getNetworkId(): number;
    public setCellLocationData(param0: number, param1: number, param2: number): void;
    public fillInNotifierBundle(param0: Bundle): void;
    public getBaseStationLongitude(): number;
    public setStateInvalid(): void;
    public hashCode(): number;
    public static convertQuartSecToDecDegrees(param0: number): number;
}
