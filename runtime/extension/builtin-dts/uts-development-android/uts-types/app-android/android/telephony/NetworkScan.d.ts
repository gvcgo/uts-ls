import Class from '../../java/lang/Class';
export default class NetworkScan {
    public static class: Class<NetworkScan>;
    public static ERROR_MODEM_ERROR: number;
    public static ERROR_INVALID_SCAN: number;
    public static SUCCESS: number;
    public static ERROR_UNSUPPORTED: number;
    public static ERROR_MODEM_UNAVAILABLE: number;
    public static ERROR_RADIO_INTERFACE_ERROR: number;
    public static ERROR_INTERRUPTED: number;
    public static ERROR_INVALID_SCANID: number;
    public constructor();
    public stopScan(): void;
}
