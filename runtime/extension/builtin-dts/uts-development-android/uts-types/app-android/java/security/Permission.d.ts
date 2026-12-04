import Guard from '../../java/security/Guard';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import PermissionCollection from '../../java/security/PermissionCollection';
import Serializable from '../../java/io/Serializable';
export default class Permission implements Guard, Serializable {
    public static class: Class<Permission>;
    public constructor(param0: string);
    public getActions(): string;
    public newPermissionCollection(): PermissionCollection;
    public implies(param0: Permission): boolean;
    public getName(): string;
    public checkGuard(param0: Object): void;
}
