import X509Certificate from '../../java/security/cert/X509Certificate';
import Builder from '../../android/net/Ikev2VpnProfile/Builder';
import PlatformVpnProfile from '../../android/net/PlatformVpnProfile';
import List from '../../java/util/List';
import PrivateKey from '../../java/security/PrivateKey';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ProxyInfo from '../../android/net/ProxyInfo';
export default class Ikev2VpnProfile extends PlatformVpnProfile {
    public static class: Class<Ikev2VpnProfile>;
    static Builder: typeof Builder;
    public getServerRootCaCert(): X509Certificate;
    public getUserCert(): X509Certificate;
    public getProxyInfo(): ProxyInfo;
    public getMaxMtu(): number;
    public equals(param0: Object): boolean;
    public getServerAddr(): string;
    public getUserIdentity(): string;
    public getPresharedKey(): number[];
    public getUsername(): string;
    public getAllowedAlgorithms(): List<any>;
    public isMetered(): boolean;
    public isBypassable(): boolean;
    public getPassword(): string;
    public getRsaPrivateKey(): PrivateKey;
    public hashCode(): number;
}
