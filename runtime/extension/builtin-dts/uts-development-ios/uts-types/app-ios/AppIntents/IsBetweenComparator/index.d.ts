import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class IsBetweenComparator<Property, PropertyType, InputType = PropertyType.UnwrappedType, ComparatorMappingType> extends AppIntents.EntityQueryComparator<τ_0_0, τ_0_1, τ_0_2, τ_0_3>{
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.UnwrappedType, ComparatorMappingType>(mappingTransform: (param0: [InputType, InputType])=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.UnwrappedType, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: [InputType, InputType])=> ComparatorMappingType);
}