import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface SocketOptions {
    static IP_MULTICAST_LOOP: number;
    static SO_BINDADDR: number;
    static SO_SNDBUF: number;
    static IP_MULTICAST_IF: number;
    static SO_RCVBUF: number;
    static SO_TIMEOUT: number;
    static SO_OOBINLINE: number;
    static SO_KEEPALIVE: number;
    static IP_MULTICAST_IF2: number;
    static IP_TOS: number;
    static SO_BROADCAST: number;
    static SO_LINGER: number;
    static SO_REUSEADDR: number;
    static TCP_NODELAY: number;
    getOption(param0: number): Object;
    setOption(param0: number, param1: Object): void;
}
