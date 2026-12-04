import Cloneable from '../../../java/lang/Cloneable';
import Principal from '../../../java/security/Principal';
import Permission from '../../../java/security/acl/Permission';
import Enumeration from '../../../java/util/Enumeration';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface AclEntry extends Cloneable {
    getPrincipal(): Principal;
    toString(): string;
    setNegativePermissions(): void;
    setPrincipal(param0: Principal): boolean;
    isNegative(): boolean;
    addPermission(param0: Permission): boolean;
    clone(): Object;
    permissions(): Enumeration<any>;
    checkPermission(param0: Permission): boolean;
    removePermission(param0: Permission): boolean;
}
