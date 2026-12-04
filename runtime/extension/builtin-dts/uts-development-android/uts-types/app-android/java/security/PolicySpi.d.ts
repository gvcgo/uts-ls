import Permission from '../../java/security/Permission';
import ProtectionDomain from '../../java/security/ProtectionDomain';
import Class from '../../java/lang/Class';
import CodeSource from '../../java/security/CodeSource';
import PermissionCollection from '../../java/security/PermissionCollection';
export default class PolicySpi {
    public static class: Class<PolicySpi>;
    public constructor();
    protected engineImplies(param0: ProtectionDomain, param1: Permission): boolean;
    protected engineGetPermissions(param0: CodeSource): PermissionCollection;
    protected engineGetPermissions(param0: ProtectionDomain): PermissionCollection;
    protected engineRefresh(): void;
}
