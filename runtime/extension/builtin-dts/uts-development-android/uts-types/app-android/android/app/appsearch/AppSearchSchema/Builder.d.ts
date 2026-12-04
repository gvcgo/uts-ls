import AppSearchSchema from '../../../../android/app/appsearch/AppSearchSchema';
import Class from '../../../../java/lang/Class';
import PropertyConfig from '../../../../android/app/appsearch/AppSearchSchema/PropertyConfig';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public build(): AppSearchSchema;
    public addProperty(param0: PropertyConfig): Builder;
}
