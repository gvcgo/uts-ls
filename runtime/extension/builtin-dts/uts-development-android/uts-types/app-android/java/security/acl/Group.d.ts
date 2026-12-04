import Principal from '../../../java/security/Principal';
import Enumeration from '../../../java/util/Enumeration';
import Class from '../../../java/lang/Class';
export default interface Group extends Principal {
    members(): Enumeration<any>;
    removeMember(param0: Principal): boolean;
    isMember(param0: Principal): boolean;
    addMember(param0: Principal): boolean;
}
