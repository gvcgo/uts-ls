import List from '../../java/util/List';
import { KVariance } from '../../kotlin/reflect/KVariance';
import Class from '../../java/lang/Class';
import KClassifier from '../../kotlin/reflect/KClassifier';
export default interface KTypeParameter extends KClassifier {
    getUpperBounds(): List<any>;
    getName(): string;
    isReified(): boolean;
    getVariance(): KVariance;
}
