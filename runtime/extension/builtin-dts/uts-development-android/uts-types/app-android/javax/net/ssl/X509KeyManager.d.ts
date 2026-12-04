import X509Certificate from '../../../java/security/cert/X509Certificate';
import Socket from '../../../java/net/Socket';
import Principal from '../../../java/security/Principal';
import PrivateKey from '../../../java/security/PrivateKey';
import Class from '../../../java/lang/Class';
import KeyManager from '../../../javax/net/ssl/KeyManager';
export default interface X509KeyManager extends KeyManager {
    getCertificateChain(param0: string): X509Certificate[];
    getServerAliases(param0: string, param1: Principal[]): string[];
    getPrivateKey(param0: string): PrivateKey;
    chooseServerAlias(param0: string, param1: Principal[], param2: Socket): string;
    getClientAliases(param0: string, param1: Principal[]): string[];
    chooseClientAlias(param0: string[], param1: Principal[], param2: Socket): string;
}
