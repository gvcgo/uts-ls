import SocketOption from '../../java/net/SocketOption';
import Class from '../../java/lang/Class';
export default class StandardSocketOptions {
    public static class: Class<StandardSocketOptions>;
    public static SO_LINGER: SocketOption<any>;
    public static SO_SNDBUF: SocketOption<any>;
    public static SO_REUSEADDR: SocketOption<any>;
    public static SO_KEEPALIVE: SocketOption<any>;
    public static TCP_NODELAY: SocketOption<any>;
    public static IP_MULTICAST_IF: SocketOption<any>;
    public static IP_MULTICAST_LOOP: SocketOption<any>;
    public static IP_TOS: SocketOption<any>;
    public static SO_BROADCAST: SocketOption<any>;
    public static IP_MULTICAST_TTL: SocketOption<any>;
    public static SO_RCVBUF: SocketOption<any>;
}
