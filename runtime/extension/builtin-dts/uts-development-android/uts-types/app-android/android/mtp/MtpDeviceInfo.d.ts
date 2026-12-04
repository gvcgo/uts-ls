import Class from '../../java/lang/Class';
export default class MtpDeviceInfo {
    public static class: Class<MtpDeviceInfo>;
    public getVersion(): string;
    public isOperationSupported(param0: number): boolean;
    public getSerialNumber(): string;
    public getManufacturer(): string;
    public getModel(): string;
    public getEventsSupported(): number[];
    public isEventSupported(param0: number): boolean;
    public getOperationsSupported(): number[];
}
