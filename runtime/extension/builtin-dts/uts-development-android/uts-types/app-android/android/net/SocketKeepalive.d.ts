import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
import Callback from '../../android/net/SocketKeepalive/Callback';
export default class SocketKeepalive implements AutoCloseable {
    public static class: Class<SocketKeepalive>;
    public static ERROR_INVALID_INTERVAL: number;
    public static ERROR_INSUFFICIENT_RESOURCES: number;
    public static ERROR_SOCKET_NOT_IDLE: number;
    public static ERROR_INVALID_PORT: number;
    public static ERROR_HARDWARE_ERROR: number;
    public static ERROR_INVALID_IP_ADDRESS: number;
    public static ERROR_INVALID_NETWORK: number;
    public static ERROR_UNSUPPORTED: number;
    public static ERROR_INVALID_LENGTH: number;
    public static ERROR_INVALID_SOCKET: number;
    static Callback: typeof Callback;
    public constructor();
    public start(param0: number): void;
    public stop(): void;
    public close(): void;
}
