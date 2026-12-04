import Builder from '../../../../android/view/textclassifier/TextClassifierEvent/LanguageDetectionEvent/Builder';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import TextClassifierEvent from '../../../../android/view/textclassifier/TextClassifierEvent';
export default class LanguageDetectionEvent extends TextClassifierEvent implements Parcelable {
    public static class: Class<LanguageDetectionEvent>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
}
