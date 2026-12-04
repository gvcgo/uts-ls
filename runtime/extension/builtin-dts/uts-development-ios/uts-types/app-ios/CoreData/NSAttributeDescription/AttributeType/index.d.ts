import * as CoreData from 'CoreData';

export namespace NSAttributeDescription{
    /**
     * The types of attributes that Core Data supports.
     */
    export class AttributeType{
        /**
         * The attribute type’s cardinal value.
         */
        rawValue: CoreData.NSAttributeType
        /**
         * Creates an attribute type using the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreData.NSAttributeType);
        /**
         * An attribute that doesn’t have an explicit type.
         */
        static undefined: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a 16-bit signed integer value.
         */
        static integer16: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a 32-bit signed integer value.
         */
        static integer32: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a 64-bit signed integer value.
         */
        static integer64: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a decimal value.
         */
        static decimal: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a double value.
         */
        static double: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a float value.
         */
        static float: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a string.
         */
        static string: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a Boolean value.
         */
        static boolean: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a date.
         */
        static date: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores binary data.
         */
        static binaryData: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a universally unique identifier.
         */
        static uuid: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a uniform resource identifier.
         */
        static uri: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that derives its value from a value transformer.
         */
        static transformable: CoreData.NSAttributeDescription.AttributeType
        /**
         * An attribute that stores a managed object’s ID.
         */
        static objectID: CoreData.NSAttributeDescription.AttributeType
    }
}