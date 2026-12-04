import InetAddress from '../../../java/net/InetAddress';
import Class from '../../../java/lang/Class';
export default class RtpStream {
    public static class: Class<RtpStream>;
    public static MODE_NORMAL: number;
    public static MODE_SEND_ONLY: number;
    public static MODE_RECEIVE_ONLY: number;
    public constructor();
    public getMode(): number;
    public setMode(param0: number): void;
    public getRemotePort(): number;
    public release(): void;
    public associate(param0: InetAddress, param1: number): void;
    public isBusy(): boolean;
    public getLocalPort(): number;
    protected finalize(): void;
    public getRemoteAddress(): InetAddress;
    public getLocalAddress(): InetAddress;
}
