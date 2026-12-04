import Class from '../../../java/lang/Class';
export default class SipErrorCode {
    public static class: Class<SipErrorCode>;
    public static INVALID_REMOTE_URI: number;
    public static DATA_CONNECTION_LOST: number;
    public static TRANSACTION_TERMINTED: number;
    public static IN_PROGRESS: number;
    public static SERVER_UNREACHABLE: number;
    public static SOCKET_ERROR: number;
    public static NO_ERROR: number;
    public static CLIENT_ERROR: number;
    public static CROSS_DOMAIN_AUTHENTICATION: number;
    public static SERVER_ERROR: number;
    public static TIME_OUT: number;
    public static INVALID_CREDENTIALS: number;
    public static PEER_NOT_REACHABLE: number;
    public static toString(param0: number): string;
}
