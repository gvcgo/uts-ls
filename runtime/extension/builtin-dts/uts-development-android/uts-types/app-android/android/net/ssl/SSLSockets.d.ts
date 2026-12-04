import SSLSocket from '../../../javax/net/ssl/SSLSocket';
import Class from '../../../java/lang/Class';
export default class SSLSockets {
    public static class: Class<SSLSockets>;
    public static exportKeyingMaterial(param0: SSLSocket, param1: string, param2: number[], param3: number): number[];
    public static isSupportedSocket(param0: SSLSocket): boolean;
    public static setUseSessionTickets(param0: SSLSocket, param1: boolean): void;
}
