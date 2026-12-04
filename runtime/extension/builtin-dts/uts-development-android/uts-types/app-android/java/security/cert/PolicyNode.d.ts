import Iterator from '../../../java/util/Iterator';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default interface PolicyNode {
    getPolicyQualifiers(): Set<any>;
    getDepth(): number;
    getExpectedPolicies(): Set<any>;
    getChildren(): Iterator<any>;
    getValidPolicy(): string;
    getParent(): PolicyNode;
    isCritical(): boolean;
}
