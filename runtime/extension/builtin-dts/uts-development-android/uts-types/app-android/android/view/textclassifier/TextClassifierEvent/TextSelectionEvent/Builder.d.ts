import Builder from '../../../../../android/view/textclassifier/TextClassifierEvent/Builder';
import Class from '../../../../../java/lang/Class';
import TextSelectionEvent from '../../../../../android/view/textclassifier/TextClassifierEvent/TextSelectionEvent';
export default class Builder extends Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setRelativeWordStartIndex(param0: number): Builder;
    public build(): TextSelectionEvent;
    public setRelativeWordEndIndex(param0: number): Builder;
    public setRelativeSuggestedWordStartIndex(param0: number): Builder;
    public setRelativeSuggestedWordEndIndex(param0: number): Builder;
}
