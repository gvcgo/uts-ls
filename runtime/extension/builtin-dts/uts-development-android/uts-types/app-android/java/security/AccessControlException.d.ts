import Permission from '../../java/security/Permission';
import Class from '../../java/lang/Class';
import SecurityException from '../../java/lang/SecurityException';
export default class AccessControlException extends SecurityException {
    public static class: Class<AccessControlException>;
    public constructor(param0: string, param1: Permission);
    public constructor(param0: string);
    public getPermission(): Permission;
}
