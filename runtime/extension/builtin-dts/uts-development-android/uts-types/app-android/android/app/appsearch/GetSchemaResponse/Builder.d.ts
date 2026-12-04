import AppSearchSchema from '../../../../android/app/appsearch/AppSearchSchema';
import Class from '../../../../java/lang/Class';
import GetSchemaResponse from '../../../../android/app/appsearch/GetSchemaResponse';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setVersion(param0: number): Builder;
    public build(): GetSchemaResponse;
    public addSchema(param0: AppSearchSchema): Builder;
}
