import KAnnotatedElement from '../../kotlin/reflect/KAnnotatedElement';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlin/reflect/KType/DefaultImpls';
import KClassifier from '../../kotlin/reflect/KClassifier';
export default interface KType extends KAnnotatedElement {
    static DefaultImpls: typeof DefaultImpls;
    isMarkedNullable(): boolean;
    getArguments(): List<any>;
    getClassifier(): KClassifier | undefined;
}
