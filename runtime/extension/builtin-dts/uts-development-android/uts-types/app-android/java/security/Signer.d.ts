import KeyPair from '../../java/security/KeyPair';
import Identity from '../../java/security/Identity';
import PrivateKey from '../../java/security/PrivateKey';
import IdentityScope from '../../java/security/IdentityScope';
import Class from '../../java/lang/Class';
export default class Signer extends Identity {
    public static class: Class<Signer>;
    public constructor(param0: string, param1: IdentityScope);
    protected constructor();
    public constructor(param0: string);
    public toString(): string;
    public getPrivateKey(): PrivateKey;
    public setKeyPair(param0: KeyPair): void;
    public toString(param0: boolean): string;
}
