import Permission from '../../java/security/Permission';
import ProtectionDomain from '../../java/security/ProtectionDomain';
import Class from '../../java/lang/Class';
import CodeSource from '../../java/security/CodeSource';
import PermissionCollection from '../../java/security/PermissionCollection';
import Provider from '../../java/security/Provider';
import Parameters from '../../java/security/Policy/Parameters';
export default class Policy {
    public static class: Class<Policy>;
    public static UNSUPPORTED_EMPTY_COLLECTION: PermissionCollection;
    static Parameters: typeof Parameters;
    public constructor();
    public getProvider(): Provider;
    public implies(param0: ProtectionDomain, param1: Permission): boolean;
    public getType(): string;
    public getPermissions(param0: CodeSource): PermissionCollection;
    public getPermissions(param0: ProtectionDomain): PermissionCollection;
    public getParameters(): Parameters;
    public refresh(): void;
    public static getPolicy(): Policy;
    public static getInstance(param0: string, param1: Parameters, param2: Provider): Policy;
    public static getInstance(param0: string, param1: Parameters, param2: string): Policy;
    public static setPolicy(param0: Policy): void;
    public static getInstance(param0: string, param1: Parameters): Policy;
}
