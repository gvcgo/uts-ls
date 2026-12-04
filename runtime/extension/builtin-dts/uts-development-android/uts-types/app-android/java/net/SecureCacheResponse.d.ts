import List from '../../java/util/List';
import Principal from '../../java/security/Principal';
import CacheResponse from '../../java/net/CacheResponse';
import Class from '../../java/lang/Class';
export default class SecureCacheResponse extends CacheResponse {
    public static class: Class<SecureCacheResponse>;
    public constructor();
    public getCipherSuite(): string;
    public getLocalCertificateChain(): List<any>;
    public getServerCertificateChain(): List<any>;
    public getLocalPrincipal(): Principal;
    public getPeerPrincipal(): Principal;
}
