import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class ContainsComparator<Property, PropertyType, InputType, ComparatorMappingType> extends AppIntents.EntityQueryComparator<τ_0_0, τ_0_1, τ_0_2, τ_0_3>{
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.Element, ComparatorMappingType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.Element, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.UnwrappedType.Element, ComparatorMappingType, PropertyType.UnwrappedType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = PropertyType.UnwrappedType.Element, ComparatorMappingType, Spec, PropertyType.UnwrappedType>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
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
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType = Foundation.AttributedString, InputType = Foundation.AttributedString, ComparatorMappingType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType = Foundation.AttributedString, InputType = Foundation.AttributedString, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = Foundation.AttributedString, ComparatorMappingType>(mappingTransform: (param0: (InputType))=> ComparatorMappingType);
    /**
     * @paramLabel withResolvers
     * @paramLabel mappingTransform
     */
    constructor<Property, PropertyType, InputType = Foundation.AttributedString, ComparatorMappingType, Spec>(withResolvers: (param0: void)=> Spec, mappingTransform: (param0: (InputType))=> ComparatorMappingType);
}