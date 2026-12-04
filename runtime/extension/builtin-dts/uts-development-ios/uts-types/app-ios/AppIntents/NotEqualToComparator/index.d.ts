import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class NotEqualToComparator<Property, PropertyType, ComparatorMappingType> extends AppIntents.EntityQueryComparator<τ_0_0, τ_0_1, τ_0_1, τ_0_2>{
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, ComparatorMappingType>(mappingTransform: (param0: (PropertyType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (PropertyType))=> ComparatorMappingType);
}