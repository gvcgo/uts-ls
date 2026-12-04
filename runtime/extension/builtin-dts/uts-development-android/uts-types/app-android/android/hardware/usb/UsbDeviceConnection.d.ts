import UsbRequest from '../../../android/hardware/usb/UsbRequest';
import UsbEndpoint from '../../../android/hardware/usb/UsbEndpoint';
import UsbConfiguration from '../../../android/hardware/usb/UsbConfiguration';
import Class from '../../../java/lang/Class';
import UsbInterface from '../../../android/hardware/usb/UsbInterface';
export default class UsbDeviceConnection {
    public static class: Class<UsbDeviceConnection>;
    public constructor();
    public getFileDescriptor(): number;
    public releaseInterface(param0: UsbInterface): boolean;
    public getSerial(): string;
    public controlTransfer(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number, param6: number): number;
    public getRawDescriptors(): number[];
    public close(): void;
    public setInterface(param0: UsbInterface): boolean;
    public setConfiguration(param0: UsbConfiguration): boolean;
    protected finalize(): void;
    public controlTransfer(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number, param6: number, param7: number): number;
    public claimInterface(param0: UsbInterface, param1: boolean): boolean;
    public bulkTransfer(param0: UsbEndpoint, param1: number[], param2: number, param3: number, param4: number): number;
    public requestWait(): UsbRequest;
    public requestWait(param0: number): UsbRequest;
    public bulkTransfer(param0: UsbEndpoint, param1: number[], param2: number, param3: number): number;
}
