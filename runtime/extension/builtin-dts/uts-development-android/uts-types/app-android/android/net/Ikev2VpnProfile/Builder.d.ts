import X509Certificate from '../../../java/security/cert/X509Certificate';
import List from '../../../java/util/List';
import PrivateKey from '../../../java/security/PrivateKey';
import Ikev2VpnProfile from '../../../android/net/Ikev2VpnProfile';
import Class from '../../../java/lang/Class';
import ProxyInfo from '../../../android/net/ProxyInfo';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string);
    public setAuthPsk(param0: number[]): Builder;
    public setBypassable(param0: boolean): Builder;
    public setMaxMtu(param0: number): Builder;
    public setAllowedAlgorithms(param0: List<any>): Builder;
    public setAuthUsernamePassword(param0: string, param1: string, param2: X509Certificate): Builder;
    public setAuthDigitalSignature(param0: X509Certificate, param1: PrivateKey, param2: X509Certificate): Builder;
    public setProxy(param0: ProxyInfo): Builder;
    public build(): Ikev2VpnProfile;
    public setMetered(param0: boolean): Builder;
}
