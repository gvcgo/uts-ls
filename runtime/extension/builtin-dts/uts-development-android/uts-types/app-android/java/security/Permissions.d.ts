import Permission from '../../java/security/Permission';
import Enumeration from '../../java/util/Enumeration';
import Class from '../../java/lang/Class';
import PermissionCollection from '../../java/security/PermissionCollection';
import Serializable from '../../java/io/Serializable';
export default class Permissions extends PermissionCollection implements Serializable {
    public static class: Class<Permissions>;
    public constructor();
    public add(param0: Permission): void;
    public implies(param0: Permission): boolean;
    public elements(): Enumeration<any>;
}
