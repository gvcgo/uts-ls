import List from '../../../../../java/util/List';
import ConnectionSpec from '../../../../../dc/squareup/okhttp3/ConnectionSpec';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import IOException from '../../../../../java/io/IOException';
import Class from '../../../../../java/lang/Class';
export default class ConnectionSpecSelector {
    public static class: Class<ConnectionSpecSelector>;
    public constructor(param0: List<any>);
    public configureSecureSocket(param0: SSLSocket): ConnectionSpec;
    public connectionFailed(param0: IOException): boolean;
}
