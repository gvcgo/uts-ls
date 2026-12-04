import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class HasSuffixComparator<Property, PropertyType, InputType, ComparatorMappingType> extends AppIntents.EntityQueryComparator<τ_0_0, τ_0_1, τ_0_2, τ_0_3>{
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType = Swift.String, InputType = Swift.String, ComparatorMappingType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType = Swift.String, InputType = Swift.String, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = Swift.String, ComparatorMappingType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = Swift.String, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
}