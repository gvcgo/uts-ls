import Permission from '../../java/security/Permission';
import Enumeration from '../../java/util/Enumeration';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class PermissionCollection implements Serializable {
    public static class: Class<PermissionCollection>;
    public constructor();
    public add(param0: Permission): void;
    public isReadOnly(): boolean;
    public implies(param0: Permission): boolean;
    public setReadOnly(): void;
    public elements(): Enumeration<any>;
}
