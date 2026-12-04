import List from '../../../../../java/util/List';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
import Method from '../../../../../java/lang/reflect/Method';
import Platform from '../../../../../dc/squareup/okhttp3/internal/platform/Platform';
export default class JdkWithJettyBootPlatform extends Platform {
    public static class: Class<JdkWithJettyBootPlatform>;
    public constructor(param0: Method, param1: Method, param2: Method, param3: Class<any>, param4: Class<any>);
    public getSelectedProtocol(param0: SSLSocket): string;
    public configureTlsExtensions(param0: SSLSocket, param1: string, param2: List<any>): void;
    public afterHandshake(param0: SSLSocket): void;
    public static buildIfSupported(): Platform;
}
