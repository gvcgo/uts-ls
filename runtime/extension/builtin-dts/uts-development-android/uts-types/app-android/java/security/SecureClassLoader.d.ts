import ProtectionDomain from '../../java/security/ProtectionDomain';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import CodeSource from '../../java/security/CodeSource';
import PermissionCollection from '../../java/security/PermissionCollection';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class SecureClassLoader extends ClassLoader {
    public static class: Class<SecureClassLoader>;
    protected constructor();
    protected constructor(param0: ClassLoader);
    protected defineClass(param0: string, param1: number[], param2: number, param3: number, param4: ProtectionDomain): Class<any>;
    protected defineClass(param0: string, param1: number[], param2: number, param3: number): Class<any>;
    protected getPermissions(param0: CodeSource): PermissionCollection;
    protected defineClass(param0: number[], param1: number, param2: number): Class<any>;
    protected defineClass(param0: string, param1: ByteBuffer, param2: ProtectionDomain): Class<any>;
}
