import Principal from '../../java/security/Principal';
import Permission from '../../java/security/Permission';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import CodeSource from '../../java/security/CodeSource';
import PermissionCollection from '../../java/security/PermissionCollection';
export default class ProtectionDomain {
    public static class: Class<ProtectionDomain>;
    public constructor(param0: CodeSource, param1: PermissionCollection);
    public constructor(param0: CodeSource, param1: PermissionCollection, param2: ClassLoader, param3: Principal[]);
    public getPermissions(): PermissionCollection;
    public getClassLoader(): ClassLoader;
    public getPrincipals(): Principal[];
    public implies(param0: Permission): boolean;
    public getCodeSource(): CodeSource;
}
