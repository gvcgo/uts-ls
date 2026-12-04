import InetAddress from '../../../../../java/net/InetAddress';
import Socket from '../../../../../java/net/Socket';
import HttpParams from '../../../../../org/apache/http/params/HttpParams';
import Class from '../../../../../java/lang/Class';
export default interface SocketFactory {
    isSecure(param0: Socket): boolean;
    connectSocket(param0: Socket, param1: string, param2: number, param3: InetAddress, param4: number, param5: HttpParams): Socket;
    createSocket(): Socket;
}
