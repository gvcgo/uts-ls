import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface TestTarget extends Annotation {
    methodArgs(): Class<any>[];
    methodName(): string;
    conceptName(): string;
}
