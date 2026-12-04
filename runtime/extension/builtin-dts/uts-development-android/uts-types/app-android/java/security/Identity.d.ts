import PublicKey from '../../java/security/PublicKey';
import Serializable from '../../java/io/Serializable';
import Principal from '../../java/security/Principal';
import IdentityScope from '../../java/security/IdentityScope';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Certificate from '../../java/security/Certificate';
export default class Identity implements Principal, Serializable {
    public static class: Class<Identity>;
    public constructor(param0: string, param1: IdentityScope);
    protected constructor();
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public setInfo(param0: string): void;
    public certificates(): Certificate[];
    public getPublicKey(): PublicKey;
    public getInfo(): string;
    public addCertificate(param0: Certificate): void;
    public getName(): string;
    public setPublicKey(param0: PublicKey): void;
    public toString(param0: boolean): string;
    public getScope(): IdentityScope;
    protected identityEquals(param0: Identity): boolean;
    public removeCertificate(param0: Certificate): void;
    public hashCode(): number;
}
