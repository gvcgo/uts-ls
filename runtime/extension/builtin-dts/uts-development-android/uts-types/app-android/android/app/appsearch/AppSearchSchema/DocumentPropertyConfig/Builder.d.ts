import DocumentPropertyConfig from '../../../../../android/app/appsearch/AppSearchSchema/DocumentPropertyConfig';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string);
    public setShouldIndexNestedProperties(param0: boolean): Builder;
    public build(): DocumentPropertyConfig;
    public setCardinality(param0: number): Builder;
}
