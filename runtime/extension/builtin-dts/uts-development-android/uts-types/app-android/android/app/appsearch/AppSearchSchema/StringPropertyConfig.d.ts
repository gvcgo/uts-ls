import Builder from '../../../../android/app/appsearch/AppSearchSchema/StringPropertyConfig/Builder';
import Class from '../../../../java/lang/Class';
import PropertyConfig from '../../../../android/app/appsearch/AppSearchSchema/PropertyConfig';
export default class StringPropertyConfig extends PropertyConfig {
    public static class: Class<StringPropertyConfig>;
    public static INDEXING_TYPE_EXACT_TERMS: number;
    public static INDEXING_TYPE_PREFIXES: number;
    public static TOKENIZER_TYPE_NONE: number;
    public static TOKENIZER_TYPE_PLAIN: number;
    public static INDEXING_TYPE_NONE: number;
    static Builder: typeof Builder;
    public constructor();
    public getIndexingType(): number;
    public getTokenizerType(): number;
}
