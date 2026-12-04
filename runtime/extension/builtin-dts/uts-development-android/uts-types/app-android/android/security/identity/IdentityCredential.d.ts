import X509Certificate from '../../../java/security/cert/X509Certificate';
import KeyPair from '../../../java/security/KeyPair';
import Collection from '../../../java/util/Collection';
import PublicKey from '../../../java/security/PublicKey';
import Instant from '../../../java/time/Instant';
import PersonalizationData from '../../../android/security/identity/PersonalizationData';
import ResultData from '../../../android/security/identity/ResultData';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default class IdentityCredential {
    public static class: Class<IdentityCredential>;
    public constructor();
    public storeStaticAuthenticationData(param0: X509Certificate, param1: Instant, param2: number[]): void;
    public proveOwnership(param0: number[]): number[];
    public setAllowUsingExpiredKeys(param0: boolean): void;
    public setAvailableAuthenticationKeys(param0: number, param1: number): void;
    public createEphemeralKeyPair(): KeyPair;
    public getAuthKeysNeedingCertification(): Collection<any>;
    public delete(param0: number[]): number[];
    public getEntries(param0: number[], param1: Map<any, any>, param2: number[], param3: number[]): ResultData;
    public encryptMessageToReader(param0: number[]): number[];
    public setAllowUsingExhaustedKeys(param0: boolean): void;
    public update(param0: PersonalizationData): number[];
    public decryptMessageFromReader(param0: number[]): number[];
    public getAuthenticationDataUsageCount(): number[];
    public getCredentialKeyCertificateChain(): Collection<any>;
    public storeStaticAuthenticationData(param0: X509Certificate, param1: number[]): void;
    public setReaderEphemeralPublicKey(param0: PublicKey): void;
}
