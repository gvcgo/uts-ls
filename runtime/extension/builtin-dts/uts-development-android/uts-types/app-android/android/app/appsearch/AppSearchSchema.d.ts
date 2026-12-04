import DocumentPropertyConfig from '../../../android/app/appsearch/AppSearchSchema/DocumentPropertyConfig';
import StringPropertyConfig from '../../../android/app/appsearch/AppSearchSchema/StringPropertyConfig';
import PropertyConfig from '../../../android/app/appsearch/AppSearchSchema/PropertyConfig';
import List from '../../../java/util/List';
import BytesPropertyConfig from '../../../android/app/appsearch/AppSearchSchema/BytesPropertyConfig';
import BooleanPropertyConfig from '../../../android/app/appsearch/AppSearchSchema/BooleanPropertyConfig';
import Builder from '../../../android/app/appsearch/AppSearchSchema/Builder';
import LongPropertyConfig from '../../../android/app/appsearch/AppSearchSchema/LongPropertyConfig';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import DoublePropertyConfig from '../../../android/app/appsearch/AppSearchSchema/DoublePropertyConfig';
export default class AppSearchSchema {
    public static class: Class<AppSearchSchema>;
    static DocumentPropertyConfig: typeof DocumentPropertyConfig;
    static BytesPropertyConfig: typeof BytesPropertyConfig;
    static Builder: typeof Builder;
    static LongPropertyConfig: typeof LongPropertyConfig;
    static DoublePropertyConfig: typeof DoublePropertyConfig;
    static PropertyConfig: typeof PropertyConfig;
    static BooleanPropertyConfig: typeof BooleanPropertyConfig;
    static StringPropertyConfig: typeof StringPropertyConfig;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getProperties(): List<any>;
    public getSchemaType(): string;
    public hashCode(): number;
}
