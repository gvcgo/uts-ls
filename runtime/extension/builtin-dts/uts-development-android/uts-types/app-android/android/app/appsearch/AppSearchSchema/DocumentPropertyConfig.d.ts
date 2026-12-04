import Builder from '../../../../android/app/appsearch/AppSearchSchema/DocumentPropertyConfig/Builder';
import Class from '../../../../java/lang/Class';
import PropertyConfig from '../../../../android/app/appsearch/AppSearchSchema/PropertyConfig';
export default class DocumentPropertyConfig extends PropertyConfig {
    public static class: Class<DocumentPropertyConfig>;
    static Builder: typeof Builder;
    public constructor();
    public shouldIndexNestedProperties(): boolean;
    public getSchemaType(): string;
}
