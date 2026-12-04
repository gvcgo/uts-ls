import Handshake from '../../../dc/squareup/okhttp3/Handshake';
import Socket from '../../../java/net/Socket';
import Route from '../../../dc/squareup/okhttp3/Route';
import Class from '../../../java/lang/Class';
import { Protocol } from '../../../dc/squareup/okhttp3/Protocol';
export default interface Connection {
    socket(): Socket;
    handshake(): Handshake;
    route(): Route;
    protocol(): Protocol;
}
