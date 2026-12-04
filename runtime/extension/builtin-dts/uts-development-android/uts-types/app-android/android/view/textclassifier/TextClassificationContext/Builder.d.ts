import Class from '../../../../java/lang/Class';
import TextClassificationContext from '../../../../android/view/textclassifier/TextClassificationContext';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string);
    public build(): TextClassificationContext;
    public setWidgetVersion(param0: string): Builder;
}
