import Principal from '../../../java/security/Principal';
import Permission from '../../../java/security/acl/Permission';
import Enumeration from '../../../java/util/Enumeration';
import Class from '../../../java/lang/Class';
import AclEntry from '../../../java/security/acl/AclEntry';
import Owner from '../../../java/security/acl/Owner';
export default interface Acl extends Owner {
    toString(): string;
    entries(): Enumeration<any>;
    removeEntry(param0: Principal, param1: AclEntry): boolean;
    getPermissions(param0: Principal): Enumeration<any>;
    getName(): string;
    setName(param0: Principal, param1: string): void;
    addEntry(param0: Principal, param1: AclEntry): boolean;
    checkPermission(param0: Principal, param1: Permission): boolean;
}
