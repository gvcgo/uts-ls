import List from '../../../../../java/util/List';
import X509TrustManager from '../../../../../javax/net/ssl/X509TrustManager';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
import Method from '../../../../../java/lang/reflect/Method';
import Platform from '../../../../../dc/squareup/okhttp3/internal/platform/Platform';
import SSLSocketFactory from '../../../../../javax/net/ssl/SSLSocketFactory';
export default class Jdk9Platform extends Platform {
    public static class: Class<Jdk9Platform>;
    public setProtocolMethod: Method;
    public getProtocolMethod: Method;
    public constructor(param0: Method, param1: Method);
    public getSelectedProtocol(param0: SSLSocket): string;
    public configureTlsExtensions(param0: SSLSocket, param1: string, param2: List<any>): void;
    public trustManager(param0: SSLSocketFactory): X509TrustManager;
    public static buildIfSupported(): Jdk9Platform;
}
