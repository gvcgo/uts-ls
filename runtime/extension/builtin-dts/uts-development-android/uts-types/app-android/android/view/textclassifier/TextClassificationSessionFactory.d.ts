import TextClassifier from '../../../android/view/textclassifier/TextClassifier';
import Class from '../../../java/lang/Class';
import TextClassificationContext from '../../../android/view/textclassifier/TextClassificationContext';
export default interface TextClassificationSessionFactory {
    createTextClassificationSession(param0: TextClassificationContext): TextClassifier;
}
