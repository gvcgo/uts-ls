import DomainCombiner from '../../../java/security/DomainCombiner';
import ProtectionDomain from '../../../java/security/ProtectionDomain';
import Class from '../../../java/lang/Class';
import Subject from '../../../javax/security/auth/Subject';
export default class SubjectDomainCombiner implements DomainCombiner {
    public static class: Class<SubjectDomainCombiner>;
    public constructor(param0: Subject);
    public getSubject(): Subject;
    public combine(param0: ProtectionDomain[], param1: ProtectionDomain[]): ProtectionDomain[];
}
