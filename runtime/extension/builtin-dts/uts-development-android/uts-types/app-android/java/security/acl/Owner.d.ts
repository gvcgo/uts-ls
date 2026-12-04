import Principal from '../../../java/security/Principal';
import Class from '../../../java/lang/Class';
export default interface Owner {
    addOwner(param0: Principal, param1: Principal): boolean;
    isOwner(param0: Principal): boolean;
    deleteOwner(param0: Principal, param1: Principal): boolean;
}
