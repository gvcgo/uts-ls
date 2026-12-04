import StringPropertyConfig from '../../../../../android/app/appsearch/AppSearchSchema/StringPropertyConfig';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setCardinality(param0: number): Builder;
    public build(): StringPropertyConfig;
    public setIndexingType(param0: number): Builder;
    public setTokenizerType(param0: number): Builder;
}
