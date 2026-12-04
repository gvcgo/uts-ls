import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface Deprecated extends Annotation {
    since(): string;
    forRemoval(): boolean;
}
