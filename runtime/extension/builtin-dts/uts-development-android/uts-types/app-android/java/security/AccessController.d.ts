import AccessControlContext from '../../java/security/AccessControlContext';
import Permission from '../../java/security/Permission';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import PrivilegedExceptionAction from '../../java/security/PrivilegedExceptionAction';
import PrivilegedAction from '../../java/security/PrivilegedAction';
export default class AccessController {
    public static class: Class<AccessController>;
    public static doPrivilegedWithCombiner<T>(param0: PrivilegedExceptionAction<any>): Object;
    public static doPrivileged<T>(param0: PrivilegedExceptionAction<any>, param1: AccessControlContext): Object;
    public static getContext(): AccessControlContext;
    public static doPrivilegedWithCombiner<T>(param0: PrivilegedAction<any>): Object;
    public static checkPermission(param0: Permission): void;
    public static doPrivileged<T>(param0: PrivilegedAction<any>): Object;
    public static doPrivileged<T>(param0: PrivilegedExceptionAction<any>): Object;
    public static doPrivileged<T>(param0: PrivilegedAction<any>, param1: AccessControlContext): Object;
}
