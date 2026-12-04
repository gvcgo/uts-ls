import Bundle from '../../../../android/os/Bundle';
import TextClassification from '../../../../android/view/textclassifier/TextClassification';
import TextSelection from '../../../../android/view/textclassifier/TextSelection';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number, param1: number);
    public build(): TextSelection;
    public setEntityType(param0: string, param1: number): Builder;
    public setExtras(param0: Bundle): Builder;
    public setId(param0: string): Builder;
    public setTextClassification(param0: TextClassification): Builder;
}
