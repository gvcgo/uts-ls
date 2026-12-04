import List from '../../../java/util/List';
import SSLSession from '../../../javax/net/ssl/SSLSession';
import Class from '../../../java/lang/Class';
export default class ExtendedSSLSession implements SSLSession {
    public static class: Class<ExtendedSSLSession>;
    public constructor();
    public getLocalSupportedSignatureAlgorithms(): string[];
    public getRequestedServerNames(): List<any>;
    public getPeerSupportedSignatureAlgorithms(): string[];
}
