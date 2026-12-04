import TextClassifier from '../../../android/view/textclassifier/TextClassifier';
import Class from '../../../java/lang/Class';
import TextClassificationContext from '../../../android/view/textclassifier/TextClassificationContext';
import TextClassificationSessionFactory from '../../../android/view/textclassifier/TextClassificationSessionFactory';
export default class TextClassificationManager {
    public static class: Class<TextClassificationManager>;
    public constructor();
    public setTextClassifier(param0: TextClassifier): void;
    public getTextClassifier(): TextClassifier;
    public createTextClassificationSession(param0: TextClassificationContext): TextClassifier;
    public setTextClassificationSessionFactory(param0: TextClassificationSessionFactory): void;
}
