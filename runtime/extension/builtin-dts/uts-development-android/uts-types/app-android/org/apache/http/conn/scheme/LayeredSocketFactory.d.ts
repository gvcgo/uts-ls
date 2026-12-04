import Socket from '../../../../../java/net/Socket';
import SocketFactory from '../../../../../org/apache/http/conn/scheme/SocketFactory';
import Class from '../../../../../java/lang/Class';
export default interface LayeredSocketFactory extends SocketFactory {
    createSocket(param0: Socket, param1: string, param2: number, param3: boolean): Socket;
}
