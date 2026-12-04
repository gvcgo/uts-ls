import X509Certificate from '../../java/security/cert/X509Certificate';
import Principal from '../../java/security/Principal';
import PrivateKey from '../../java/security/PrivateKey';
import Class from '../../java/lang/Class';
export default class ClientCertRequest {
    public static class: Class<ClientCertRequest>;
    public constructor();
    public proceed(param0: PrivateKey, param1: X509Certificate[]): void;
    public getPort(): number;
    public ignore(): void;
    public getPrincipals(): Principal[];
    public getKeyTypes(): string[];
    public cancel(): void;
    public getHost(): string;
}
