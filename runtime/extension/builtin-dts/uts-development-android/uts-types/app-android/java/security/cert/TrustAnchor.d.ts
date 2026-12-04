import X509Certificate from '../../../java/security/cert/X509Certificate';
import X500Principal from '../../../javax/security/auth/x500/X500Principal';
import PublicKey from '../../../java/security/PublicKey';
import Class from '../../../java/lang/Class';
export default class TrustAnchor {
    public static class: Class<TrustAnchor>;
    public constructor(param0: string, param1: PublicKey, param2: number[]);
    public constructor(param0: X500Principal, param1: PublicKey, param2: number[]);
    public constructor(param0: X509Certificate, param1: number[]);
    public toString(): string;
    public getCAName(): string;
    public getCA(): X500Principal;
    public getTrustedCert(): X509Certificate;
    public getNameConstraints(): number[];
    public getCAPublicKey(): PublicKey;
}
