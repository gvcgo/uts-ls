import Permission from '../../java/security/Permission';
import DomainCombiner from '../../java/security/DomainCombiner';
import ProtectionDomain from '../../java/security/ProtectionDomain';
import Class from '../../java/lang/Class';
export default class AccessControlContext {
    public static class: Class<AccessControlContext>;
    public constructor(param0: ProtectionDomain[]);
    public constructor(param0: AccessControlContext, param1: DomainCombiner);
    public checkPermission(param0: Permission): void;
    public getDomainCombiner(): DomainCombiner;
}
