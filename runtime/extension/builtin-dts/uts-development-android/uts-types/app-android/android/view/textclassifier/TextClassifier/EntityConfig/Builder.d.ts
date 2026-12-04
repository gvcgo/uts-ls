import EntityConfig from '../../../../../android/view/textclassifier/TextClassifier/EntityConfig';
import Collection from '../../../../../java/util/Collection';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setIncludedTypes(param0: Collection<any>): Builder;
    public setExcludedTypes(param0: Collection<any>): Builder;
    public includeTypesFromTextClassifier(param0: boolean): Builder;
    public build(): EntityConfig;
    public setHints(param0: Collection<any>): Builder;
}
