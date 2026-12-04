import Identity from '../../java/security/Identity';
import Principal from '../../java/security/Principal';
import Enumeration from '../../java/util/Enumeration';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
export default class IdentityScope extends Identity {
    public static class: Class<IdentityScope>;
    public constructor(param0: string, param1: IdentityScope);
    protected constructor();
    public constructor(param0: string);
    public removeIdentity(param0: Identity): void;
    public toString(): string;
    public getIdentity(param0: string): Identity;
    public addIdentity(param0: Identity): void;
    public toString(param0: boolean): string;
    public getIdentity(param0: Principal): Identity;
    public getIdentity(param0: PublicKey): Identity;
    public size(): number;
    public identities(): Enumeration<any>;
    protected static setSystemScope(param0: IdentityScope): void;
    public static getSystemScope(): IdentityScope;
}
