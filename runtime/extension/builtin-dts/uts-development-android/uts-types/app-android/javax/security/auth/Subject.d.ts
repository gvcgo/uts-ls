import AccessControlContext from '../../../java/security/AccessControlContext';
import Set from '../../../java/util/Set';
import PrivilegedAction from '../../../java/security/PrivilegedAction';
import PrivilegedExceptionAction from '../../../java/security/PrivilegedExceptionAction';
import Serializable from '../../../java/io/Serializable';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
export default class Subject implements Serializable {
    public static class: Class<Subject>;
    public constructor();
    public constructor(param0: boolean, param1: Set<any>, param2: Set<any>, param3: Set<any>);
    public isReadOnly(): boolean;
    public toString(): string;
    public getPrincipals<T>(param0: Class<any>): Set<any>;
    public equals(param0: Object): boolean;
    public getPublicCredentials(): Set<any>;
    public getPrincipals(): Set<any>;
    public getPrivateCredentials(): Set<any>;
    public getPublicCredentials<T>(param0: Class<any>): Set<any>;
    public getPrivateCredentials<T>(param0: Class<any>): Set<any>;
    public setReadOnly(): void;
    public hashCode(): number;
    public static getSubject(param0: AccessControlContext): Subject;
    public static doAs<T>(param0: Subject, param1: PrivilegedAction<any>): Object;
    public static doAs<T>(param0: Subject, param1: PrivilegedExceptionAction<any>): Object;
    public static doAsPrivileged<T>(param0: Subject, param1: PrivilegedAction<any>, param2: AccessControlContext): Object;
    public static doAsPrivileged<T>(param0: Subject, param1: PrivilegedExceptionAction<any>, param2: AccessControlContext): Object;
}
