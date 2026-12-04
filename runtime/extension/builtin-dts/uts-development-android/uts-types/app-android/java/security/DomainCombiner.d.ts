import ProtectionDomain from '../../java/security/ProtectionDomain';
import Class from '../../java/lang/Class';
export default interface DomainCombiner {
    combine(param0: ProtectionDomain[], param1: ProtectionDomain[]): ProtectionDomain[];
}
