import * as τ_0_1 from 'τ_0_1';
import * as Swift from 'Swift';
import * as PropertyType from 'PropertyType';
import * as AppIntents from 'AppIntents';

export class GreaterThanOrEqualToComparator<Property, PropertyType, ComparatorMappingType, PropertyType.UnwrappedType> extends AppIntents.EntityQueryComparator<τ_0_0, τ_0_1, τ_0_1.UnwrappedType, τ_0_2>{
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, ComparatorMappingType, PropertyType.UnwrappedType>(mappingTransform: (param0: (PropertyType.UnwrappedType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, ComparatorMappingType, Spec, PropertyType.UnwrappedType>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (PropertyType.UnwrappedType))=> ComparatorMappingType);
}